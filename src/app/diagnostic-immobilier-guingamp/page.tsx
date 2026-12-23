import VillePage from "@/components/villes/VillePage";
import { getVilleMetadata, villes } from "@/lib/villes";

export const metadata = getVilleMetadata("guingamp");

export default function DiagnosticImmobilierGuingamp() {
  return <VillePage ville={villes["guingamp"]} />;
}
