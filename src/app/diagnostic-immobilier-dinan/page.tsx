import VillePage from "@/components/villes/VillePage";
import { getVilleMetadata, villes } from "@/lib/villes";

export const metadata = getVilleMetadata("dinan");

export default function DiagnosticImmobilierDinan() {
  return <VillePage ville={villes["dinan"]} />;
}
