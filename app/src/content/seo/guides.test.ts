import { describe, expect, it } from "vitest";
import { GUIDE_PAGES } from "./guides";

const NEW_1107 = ["/guida/come-scegliere-offerta-luce-gas", "/guida/fine-tutela-mercato-libero"];
const COMPARATORE = "/guida/come-funziona-comparatore-luce-gas";
const GLOSSARIO = "/guida/glossario-luce-gas";
const CAMBIO = "/guida/cambio-fornitore-luce-gas";
const NEW = [...NEW_1107, COMPARATORE, GLOSSARIO];

describe("guides registry", () => {
  it("has the 8 guides, unique paths, footer labels and the dates", () => {
    expect(GUIDE_PAGES).toHaveLength(8);
    expect(new Set(GUIDE_PAGES.map((g) => g.path)).size).toBe(8);
    for (const g of GUIDE_PAGES) {
      expect(g.footerLabel, g.path).toBeTruthy();
      expect(g.title.endsWith("| VERSUS"), g.path).toBe(true);
      expect(g.title.length, g.path).toBeLessThanOrEqual(60);
      expect(g.description.length, g.path).toBeLessThanOrEqual(160);
      if (g.path === COMPARATORE || g.path === GLOSSARIO) {
        // same day for first publication and review (the glossary sources were re-read on its publication day)
        expect(g.publishedOn, g.path).toMatch(g.path === GLOSSARIO ? /^2026-12-\d{2}$/ : /^2026-11-\d{2}$/);
        expect(g.reviewedOn, g.path).toBe(g.publishedOn);
      } else {
        expect(g.publishedOn, g.path).toBe(NEW_1107.includes(g.path) ? "2026-11-07" : "2026-11-05");
        // the cambio guide sources were re-read on 2026-12-10; the other three keep the 2026-11-07 review
        expect(g.reviewedOn, g.path).toBe(g.path === CAMBIO ? "2026-12-10" : "2026-11-07");
      }
      expect(g.faq.length, g.path).toBeGreaterThanOrEqual(4);
      expect(g.faq.length, g.path).toBeLessThanOrEqual(6);
      for (const r of g.related) expect(GUIDE_PAGES.some((x) => x.path === r), `${g.path} -> ${r}`).toBe(true);
    }
  });

  it("new guides carry the coverage and agent sentences byte-identical and no forbidden wording", () => {
    for (const g of GUIDE_PAGES.filter((x) => NEW.includes(x.path))) {
      const text = JSON.stringify(g);
      expect(text).toContain("Confrontiamo le offerte dei venditori con cui collaboriamo, non tutte quelle disponibili sul mercato.");
      expect(text).toContain("VERSUS opera come agente ed è remunerato dai venditori.");
      expect(text).not.toMatch(/chiam|demo|club|\+39|numero verde|migliore/i);
    }
  });

  it("no guide links an /offerte page, and every other guide lists guide 7 in related", () => {
    for (const g of GUIDE_PAGES) {
      expect(g.related.some((r) => r.startsWith("/offerte")), g.path).toBe(false);
      expect(new Set(g.related).size, g.path).toBe(g.related.length);
      expect(g.related.length, g.path).toBeGreaterThanOrEqual(3);
      expect(g.related.length, g.path).toBeLessThanOrEqual(4);
      if (g.path !== COMPARATORE) expect(g.related, g.path).toContain(COMPARATORE);
    }
  });

  it("each intro names the brand once as \"VERSUS, comparatore luce e gas\" and stays within 95 words", () => {
    for (const g of GUIDE_PAGES) {
      expect(g.intro.split("VERSUS, comparatore luce e gas").length - 1, g.path).toBe(1);
      expect(g.intro.trim().split(/\s+/).length, g.path).toBeLessThanOrEqual(95);
    }
  });

  it("the cambio guide states the 1 December 2026 start of the luce procedure and lists its two added sources", () => {
    const g = GUIDE_PAGES.find((x) => x.path === CAMBIO)!;
    expect(JSON.stringify(g.sections)).toContain("si applica dal 1 dicembre 2026");
    const urls = g.sources.map((s) => s.url);
    expect(urls).toContain("https://www.arera.it/fileadmin/allegati/docs/26/58-2026-R-eel-ALLEGATO_A1.pdf");
    expect(urls).toContain("https://www.ilportaleofferte.it/portaleOfferte/it/cambio-fornitore-energia-elettrica-gestore-gas-luce.page");
    expect(g.publishedOn).toBe("2026-11-05");
  });
});
