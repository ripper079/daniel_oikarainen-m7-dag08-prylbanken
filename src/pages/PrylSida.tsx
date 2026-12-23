// Dag 8 · Detaljsida. :id i adressen hämtar vi med useParams. Det är alltid TEXT, så vi gör om det till tal.
// UPPGIFT:
//   1. const { id } = useParams<{ id: string }>();  (import { Link, useParams } from "react-router")
//   2. const pryl = prylar.find((p) => p.id === Number(id));
//   3. Hittas ingen pryl: <Card rubrik="Prylen finns inte"><p>Vi hittade ingen pryl med id {id}.</p>
//        <Link to="/">← Tillbaka till alla prylar</Link></Card>
//   4. Annars en <article> med: Link "← Tillbaka till alla prylar" (to="/"), <h2>{pryl.namn}</h2>,
//        "Kategori: ...", "Ägare: ...", formatPris(pryl.prisPerDag) + " per dag", <StatusBadge ledig=... />
//        och en Button (Låna / "I din lista", avstängd om utlånad eller redan lånad) som dispatchar { typ: "laggTill", pryl }
//        (useLan() ger lan och dispatch, precis som i PrylKort).
import type { Pryl } from "../types.ts";
import { Link, useParams } from "react-router";
import Card from "../components/Card.tsx";
import { formatPris } from "../utils/format.ts";
import StatusBadge from "../components/StatusBadge.tsx";
import Button from "../components/Button.tsx";
import { useLan } from "../context/LanContext.tsx";



type PrylSidaProps = {
  prylar: Pryl[];
};

export default function PrylSida({ prylar }: PrylSidaProps) {

  const { id } = useParams<{ id: string }>();
  const pryl = prylar.find((p) => p.id === Number(id));

  const { lan, dispatch } = useLan();
  

  if (!pryl){
    return (
    <Card rubrik="Prylen finns inte">
      <p>Vi hittade ingen pryl med id {id}.</p>
       <Link to="/">← Tillbaka till alla prylar</Link>
    </Card>
    );
  }
  //Måste ligga efter koll, annars finns risk för att den är undefined!
  const arPrylLanad = lan.some((x) => x.pryl.id === pryl.id);

  return (
    <article>
      <Link to="/">← Tillbaka till alla prylar</Link>
      <h2>{pryl.namn}</h2>
      <p>Kategori: {pryl.kategori}</p>
      <p>Ägare: {pryl.agare}</p>
      <p>{formatPris(pryl.prisPerDag)} per dag</p>
      <StatusBadge ledig={pryl.ledig}></StatusBadge>
      <Button disabled={arPrylLanad || !pryl.ledig} 
      onClick={() => dispatch({ typ: "laggTill", pryl })}>{arPrylLanad ? "I din lista" : "Låna"}
      </Button>
    </article>
  )
}
