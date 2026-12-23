import VillePage from "@/components/villes/VillePage";
import { getVilleMetadata, villes } from "@/lib/villes";

export const metadata = getVilleMetadata("paimpol");

export default function DiagnosticImmobilierPaimpol() {
  return <VillePage ville={villes["paimpol"]} />;
}
