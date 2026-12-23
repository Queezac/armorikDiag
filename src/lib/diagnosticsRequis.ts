export type InfosBien = {
  type_bien: string;
  type_transaction: string;
  type_energie: string;
  annee_construction: string;
  plus15ans: string;
};

/** Diagnostics obligatoires selon le bien, affichés dans le formulaire de devis. */
export function getDiagnosticsRequis(infos: InfosBien): string[] {
  const { type_bien, type_transaction, type_energie, annee_construction, plus15ans } = infos;
  const vente = type_transaction === "Vente";
  const avant1949 = annee_construction === "Avant 1949";
  const avant1997 = avant1949 || annee_construction === "De 1949 à 01/07/1997";

  const diags = ["dpe", "erp"];
  if (vente && type_bien !== "Maison") diags.push("loi carrez");
  if (!vente) diags.push("loi boutin");
  if (avant1949) diags.push("plomb");
  if (vente && avant1997) diags.push("amiante");

  // L'électricité est contrôlée quel que soit le mode de chauffage
  if (plus15ans === "oui") {
    diags.push("electricité");
    if (type_energie.includes("Gaz")) diags.push("gaz");
  }
  return diags;
}
