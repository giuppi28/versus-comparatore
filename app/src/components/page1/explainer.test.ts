import { describe, expect, it } from "vitest";
import { COMPANY, COMPANY_ADDRESS } from "@/lib/legal/company";
import { EXPLAINER_BLOCKS, EXPLAINER_INTRO } from "./explainer";

describe("home explainer", () => {
  it("opens with the brand sentence", () => {
    expect(EXPLAINER_INTRO.startsWith("VERSUS è un comparatore luce e gas per la casa e per la partita IVA.")).toBe(true);
  });

  it("ends with the 'Chi c'è dietro VERSUS' block, whose company data equals company.ts", () => {
    const last = EXPLAINER_BLOCKS[EXPLAINER_BLOCKS.length - 1];
    expect(last.heading).toBe("Chi c'è dietro VERSUS");
    const text = last.paragraphs.join(" ");
    expect(text).toContain(`Dietro VERSUS c'è ${COMPANY.ragioneSociale}, con sede legale in ${COMPANY.sedeLegale},`);
    expect(text).toContain(COMPANY_ADDRESS.streetAddress);
    expect(text).toContain(COMPANY_ADDRESS.postalCode);
    expect(text).toContain(COMPANY_ADDRESS.addressLocality);
    expect(text).toContain(`partita IVA ${COMPANY.partitaIva},`);
    expect(text).toContain(`REA ${COMPANY.rea},`);
    expect(text).toContain(`CCIAA ${COMPANY.registroImpreseUfficio}.`);
    expect(text).toContain(`Puoi scriverci a ${COMPANY.email}.`);
  });
});
