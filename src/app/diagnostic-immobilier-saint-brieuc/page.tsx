import VillePage from "@/components/villes/VillePage";
import { getVilleMetadata, villes } from "@/lib/villes";

export const metadata = getVilleMetadata("saint-brieuc");

export default function DiagnosticImmobilierSaintBrieuc() {
  return <VillePage ville={villes["saint-brieuc"]} />;
}
