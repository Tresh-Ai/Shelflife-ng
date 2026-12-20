import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Check } from "lucide-react";
import { toast } from "sonner";
import { TripMap } from "@/components/app/TripMap";
import { ContactList } from "@/components/app/Contacts";
import { supabase } from "@/integrations/supabase/client";
import { STATUS_LABEL, VEHICLES, naira } from "@/lib/dispatch";
import { useContacts } from "@/lib/contacts";
import { useMarkets } from "@/lib/shop";
import { useTrip, useUserId, type Trip } from "@/lib/trips";

export const Route = createFileRoute("/_authenticated/trips/$id")({
  head: () => ({ meta: [{ title: "Trip — ShelfLife" }, { name: "description", content: "Live delivery status." }] }),
  component: TripPage,
});

const STEPS = ["searching", "accepted", "picked_up", "arrived", "paid", "delivered"] as const;

function TripPage() {
  const { id } = Route.useParams();
  const me = useUserId();
  const qc = useQueryClient();
  const { data: trip, isLoading } = useTrip(id);
  const { data: markets } = useMarkets();
  const isHauler = !!trip && trip.hauler_id === me;
  const isBuyer = !!trip && trip.buyer_id === me;
  const live = !!trip && (trip.status === "accepted" || trip.status === "picked_up" || trip.status === "arrived");

  // The sellers whose stock is riding along, so every side can call the others.
  const { data: carried = [] } = useQuery({
    queryKey: ["orders", "carried", id, trip?.order_ids?.join(",")],
    enabled: !!trip?.order_ids?.length,
    queryFn: async () => (await supabase.from("orders").select("id, seller_id, market_id").in("id", trip!.order_ids)).data ?? [],
  });
  const contact = useContacts([trip?.buyer_id, trip?.hauler_id, ...carried.map((o) => o.seller_id)]);
  const hauler = contact(trip?.hauler_id);
  const buyer = contact(trip?.buyer_id);

  // The hauler's phone shares its GPS position while the trip is active.
  useEffect(() => {
    if (!isHauler || !live || !navigator.geolocation) return;
    let last = 0;
    const w = navigator.geolocation.watchPosition(
      (p) => {
        if (Date.now() - last < 5000) return;
        last = Date.now();
        supabase.from("trips").update({ hauler_lat: p.coords.latitude, hauler_lng: p.coords.longitude }).eq("id", id).then();
      },
      () => toast.error("Turn on location so the buyer can follow you"),
      { enableHighAccuracy: true },
    );
    return () => navigator.geolocation.clearWatch(w);
  }, [isHauler, live, id]);

  async function setStatus(status: Trip["status"]) {
    const { error } = await supabase.from("trips").update({ status }).eq("id", id);
    if (error) toast.error(error.message);
    qc.invalidateQueries({ queryKey: ["trips"] });
  }

  if (isLoading) return <p className="p-6 text-muted-foreground">Loading…</p>;
  if (!trip) return <p className="p-6">This trip is no longer available. <Link to="/trips" className="underline">Back</Link></p>;

  const step = STEPS.indexOf(trip.status as (typeof STEPS)[number]);
  const vehicle = VEHICLES.find((v) => v.id === trip.vehicle);
  const marketName = (mid: string) => markets?.find((m) => m.id === mid)?.name ?? "Market seller";

  const parties = [
    isBuyer ? null : { label: "Buyer", contact: buyer },
    isHauler ? null : { label: "Driver", contact: hauler },
    ...carried.map((o) => ({ label: marketName(o.market_id), contact: contact(o.seller_id) })),
  ].filter((p): p is { label: string; contact: ReturnType<typeof contact> } => !!p && !!p.contact);

  return (
    <div>
      <div className="relative">
        <TripMap className="h-[45dvh] w-full"
          pickup={{ lat: trip.pickup_lat, lng: trip.pickup_lng }}
          dropoff={{ lat: trip.dropoff_lat, lng: trip.dropoff_lng }}
          hauler={trip.hauler_lat != null && trip.hauler_lng != null ? { lat: trip.hauler_lat, lng: trip.hauler_lng } : null} />
        <Link to="/trips" aria-label="Back" className="absolute top-4 left-4 z-[500] grid size-10 place-items-center rounded-full border border-border bg-white shadow-sm"><ArrowLeft className="size-5" /></Link>
      </div>
      <section className="relative z-[500] -mt-5 rounded-t-[28px] border-t border-border bg-white shadow-sm px-5 pt-3 pb-6">
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-border" />
        <div className="flex items-center gap-2">
          {trip.status === "searching" && <span className="size-2.5 animate-ping rounded-full bg-[#a84f28]" />}
          <h1 className="text-2xl font-medium tracking-tight">{STATUS_LABEL[trip.status]}</h1>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          {trip.status === "searching" ? "Haulers nearby can see your request now." :
           trip.status === "delivered" ? "Handed over and paid." :
           trip.status === "arrived" ? (isHauler ? "Collect payment from the buyer. They confirm it in the app." : "Pay the driver, then confirm below.") :
           trip.status === "paid" ? (isHauler ? "The buyer confirmed payment. Check you have it, then hand over." : "The driver will hand over your goods now.") :
           live && trip.hauler_lat == null ? "Waiting for the driver's live location." : `${trip.distance_km} km trip`}
        </p>

        {trip.status !== "cancelled" && (
          <ol className="mt-6 grid grid-cols-6 gap-1.5">
            {STEPS.map((s, i) => <li key={s} className={"h-[3px] rounded-full " + (i <= step ? "bg-primary" : "bg-border")} />)}
          </ol>
        )}

        {hauler && (
          <div className="mt-6 flex items-center gap-3 border-y py-3.5">
            <span className="grid size-11 place-items-center rounded-full bg-primary font-medium text-primary-foreground">{(hauler.full_name ?? "D")[0]?.toUpperCase()}</span>
            <div>
              <p className="font-medium">{isHauler ? "You are driving" : hauler.full_name}</p>
              <p className="text-xs text-muted-foreground">{hauler.vehicle || vehicle?.name}</p>
            </div>
          </div>
        )}

        <dl className="divide-y text-[15px]">
          <Row k="Pickup" v={trip.pickup_name} />
          <Row k="Drop-off" v={trip.dropoff_name} />
          <Row k="Load" v={trip.produce} />
          <Row k="Vehicle" v={vehicle?.name ?? trip.vehicle} />
          {trip.goods_ngn > 0 && <Row k="Produce" v={naira(trip.goods_ngn)} />}
          <Row k="Delivery" v={naira(trip.price_ngn)} />
          <Row k="Total (pay on delivery)" v={naira(trip.price_ngn + trip.goods_ngn)} bold />
        </dl>

        <ContactList people={parties} />

        <div className="mt-6 space-y-2">
          {isHauler && trip.status === "accepted" && <Action onClick={() => setStatus("picked_up")}>Confirm pickup</Action>}
          {isHauler && trip.status === "picked_up" && <Action onClick={() => setStatus("arrived")}>I've arrived at drop-off</Action>}
          {isBuyer && trip.status === "arrived" && <Action onClick={() => setStatus("paid")}>I've paid {naira(trip.price_ngn + trip.goods_ngn)}</Action>}
          {isHauler && trip.status === "paid" && <Action onClick={() => setStatus("delivered")}><Check className="size-5" /> Payment received, goods handed over</Action>}
          {isHauler && trip.status === "arrived" && <p className="text-center text-sm text-muted-foreground">Waiting for the buyer to confirm payment.</p>}
          {isBuyer && trip.status === "searching" && (
            <button onClick={() => setStatus("cancelled")} className="h-12 w-full rounded-full border border-border bg-transparent font-medium">Cancel request</button>
          )}
        </div>
      </section>
    </div>
  );
}

function Row({ k, v, bold }: { k: string; v: string; bold?: boolean }) {
  return <div className="flex justify-between gap-4 py-3"><dt className="text-muted-foreground">{k}</dt><dd className={"text-right font-medium" + (bold ? " text-primary" : "")}>{v}</dd></div>;
}
function Action({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return <button onClick={onClick} className="flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-primary text-base font-medium text-primary-foreground">{children}</button>;
}
