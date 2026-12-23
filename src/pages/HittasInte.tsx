// UPPGIFT: visa <Card rubrik="Sidan finns inte"> med texten "Den här adressen leder ingenstans."
// och en <Link to="/">Gå till startsidan</Link> (import { Link } from "react-router").
import Card from "../components/Card";
import { Link } from "react-router";
export default function HittasInte() {
  
  return (
        <Card rubrik="Sidan finns inte">
            <p>Den här adressen leder ingenstans.</p>
            <Link to="/">Gå till startsidan</Link>
        </Card>
    )
}
