import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { InteractiveMcqDeck } from "@/components/platform/InteractiveMcqDeck";
import { getCompiledGdsiExerciseMcq } from "@/data/gdsiExerciseMcq";
import {
  getCompiledRedesPrimerParcialUnit,
  getCompiledRedesPrimerParcialUnits,
} from "@/data/redesPrimerParcialMcq";
import { compileMcqRichText } from "@/utils/mcqCompiler";

describe("Multiple Choice interactivos (Redes Primer Parcial y Ejercicios GDSI)", () => {
  it("compila texto enriquecido con KaTeX, markdown y escape seguro de HTML", () => {
    const html = compileMcqRichText(
      "Valor $>30\\text{ dB}$ con **negrita**, *cursiva*, `0x0800` y 133,6 < 150",
    );
    expect(html).toContain('class="katex"');
    expect(html).toContain("<strong>negrita</strong>");
    expect(html).toContain("<em>cursiva</em>");
    expect(html).toContain("<code>0x0800</code>");
    expect(html).toContain("133,6 &lt; 150");
  });

  it("compila las 35 preguntas de Redes Primer Parcial distribuidas en 7 unidades", () => {
    const units = getCompiledRedesPrimerParcialUnits();
    const unitIds = Object.keys(units);
    expect(unitIds).toEqual(["u1", "u2", "u3", "u4", "u5", "u6", "u7"]);

    const allQuestions = unitIds.flatMap((id) => getCompiledRedesPrimerParcialUnit(id));
    expect(allQuestions).toHaveLength(35);

    allQuestions.forEach((q, idx) => {
      expect(q.number).toBe(idx + 1);
      expect(q.options.map((o) => o.key)).toEqual(["A", "B", "C", "D"]);
      expect(["A", "B", "C", "D"]).toContain(q.correctKey);
      expect(q.promptHtml.length).toBeGreaterThan(10);
      expect(q.justificationHtml.length).toBeGreaterThan(10);
    });

    const ssrHtml = renderToStaticMarkup(
      createElement(InteractiveMcqDeck, {
        courseId: "redes",
        storageScope: "primer-parcial",
        unitId: "u1",
        questions: units.u1,
      }),
    );
    expect(ssrHtml).toContain('data-testid="mcq-deck-u1"');
    expect(ssrHtml).toContain("Aciertos: 0 / 5");
    expect(ssrHtml).toContain('data-testid="mcq-opt-redes-p1-q01-B"');
  });

  it("compila y renderiza en modo compacto los 6 ejercicios MCQ de GDSI", () => {
    const exerciseIds = [
      "gdsi-ej-01",
      "gdsi-ej-02",
      "gdsi-ej-03",
      "gdsi-ej-11",
      "gdsi-ej-12",
      "gdsi-ej-34",
    ];

    for (const id of exerciseIds) {
      const items = getCompiledGdsiExerciseMcq(id);
      expect(items).toHaveLength(1);
      expect(items[0].options.map((o) => o.key)).toEqual(["A", "B", "C", "D"]);

      const ssrHtml = renderToStaticMarkup(
        createElement(InteractiveMcqDeck, {
          courseId: "gdsi",
          storageScope: "ejercicios-mcq",
          unitId: id,
          questions: items,
          compact: true,
        }),
      );
      expect(ssrHtml).toContain(`data-testid="mcq-deck-${id}"`);
      expect(ssrHtml).not.toContain('class="deck-toolbar"');
    }
  });
});
