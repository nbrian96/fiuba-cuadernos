import type { CompiledMcqItem, McqOptionKey } from "@/data/gdsiExamPrep";
import {
  P1_PROMPT_SVG,
  P1_SOLUTION_SVG,
  P2_SOLUTION_SVG,
  P3_PROMPT_SVG,
  P3_SOLUTION_SVG,
  P4_SOLUTION_SVG,
  P5_SOLUTION_SVG,
  P6_PROMPT_SVG,
  P6_SOLUTION_SVG,
  P7_PROMPT_SVG,
  P7_SOLUTION_SVG,
  P8_SOLUTION_SVG,
  P9_SOLUTION_SVG,
  P10_SOLUTION_SVG,
} from "@/data/tdaAutomatasDiagrams";
import { renderInlineMathTextToHtml } from "@/utils/katexStatic";

interface RawAutomatonMcq {
  id: string;
  number: number;
  prompt: string;
  promptDiagramHtml?: string;
  promptDiagramCaption?: string;
  options: Array<{ key: McqOptionKey; text: string }>;
  correctKey: McqOptionKey;
  justification: string;
  solutionDiagramHtml?: string;
  solutionDiagramCaption?: string;
}

function compileText(text: string): string {
  const segments = text.trim().split(/(\$[^$]+\$)/g);
  return segments
    .map((segment) => {
      if (segment.startsWith("$") && segment.endsWith("$")) {
        return renderInlineMathTextToHtml(segment);
      }
      return segment
        .replace(/\*\*((?:(?!\*\*(?!\*))[^\n])+?)\*\*(?!\*)/g, "<strong>$1</strong>")
        .replace(/`([^`\n]+?)`/g, "<code>$1</code>")
        .replace(/\n\n+/g, "<br /><br />")
        .replace(/\n/g, "<br />");
    })
    .join("");
}

const RAW_QUESTIONS: RawAutomatonMcq[] = [
  {
    id: "tda-aut-01",
    number: 1,
    prompt:
      "Determinar cuál palabra **NO** es aceptada por el siguiente autómata:",
    promptDiagramHtml: P1_PROMPT_SVG,
    promptDiagramCaption:
      "AFND-ε con estado inicial `0` y único estado de aceptación `3` (clausura $E(1) = \\{1, 3\\}$).",
    options: [
      { key: "A", text: "`1010`" },
      { key: "B", text: "`0000`" },
      { key: "C", text: "`1100`" },
      { key: "D", text: "`0100`" },
    ],
    correctKey: "A",
    justification:
      "Siguiendo los conjuntos alcanzables desde $\\{0\\}$ para `1010`: $\\{0\\} \\xrightarrow{1} \\{0,1,3\\} \\xrightarrow{0} \\{0,2\\} \\xrightarrow{1} \\{0,1,3\\} \\xrightarrow{0} \\{0,2\\}$. Como $3 \\notin \\{0,2\\}$, `1010` **no es aceptada**.",
    solutionDiagramHtml: P1_SOLUTION_SVG,
    solutionDiagramCaption:
      "Traza de subconjuntos para `1010` y caminos de aceptación para las otras tres opciones.",
  },
  {
    id: "tda-aut-02",
    number: 2,
    prompt:
      "Consideremos el lenguaje $L$ definido por la intersección de dos condiciones: $\\{w \\mid w \\text{ comienza con '1' y tiene cuando mucho un '0'}\\}$. ¿Cuál de las siguientes cadenas pertenece a este lenguaje?",
    options: [
      { key: "A", text: "`\"1001\"`" },
      { key: "B", text: "`\"011\"`" },
      { key: "C", text: "`\"110\"`" },
      { key: "D", text: "`\"1010\"`" },
    ],
    correctKey: "C",
    justification:
      "`\"110\"` cumple ambas condiciones: comienza con `'1'` y contiene exactamente un `'0'` ($\\le 1$). En cambio, `\"1001\"` y `\"1010\"` tienen dos `'0'`, y `\"011\"` comienza con `'0'`.",
    solutionDiagramHtml: P2_SOLUTION_SVG,
    solutionDiagramCaption:
      "AFD de 4 estados que reconoce $L$, resaltando el recorrido de `\"110\"`.",
  },
  {
    id: "tda-aut-03",
    number: 3,
    prompt:
      "Se define un autómata $M$ con el alfabeto $\\Sigma = \\{0, 1\\}$, conjunto de estados $Q = \\{q_0, q_1, q_2, q_3\\}$ y estados de aceptación $F = \\{q_3\\}$. ¿Cuál de las siguientes cadenas es **aceptada** por el autómata?",
    promptDiagramHtml: P3_PROMPT_SVG,
    promptDiagramCaption:
      "Tabla de la función de transición $T : Q \\times \\Sigma \\to Q$ del AFD $M$.",
    options: [
      { key: "A", text: "`\"101\"`" },
      { key: "B", text: "`\"011\"`" },
      { key: "C", text: "`\"11000\"`" },
      { key: "D", text: "`\"010\"`" },
    ],
    correctKey: "C",
    justification:
      "Al procesar `\"11000\"`: $q_0 \\xrightarrow{1} q_1 \\xrightarrow{1} q_1 \\xrightarrow{0} q_2 \\xrightarrow{0} q_3 \\xrightarrow{0} q_3 \\in F$. En general, $M$ acepta cadenas de longitud $\\ge 3$ terminadas en `00`.",
    solutionDiagramHtml: P3_SOLUTION_SVG,
    solutionDiagramCaption:
      "Grafo de estados reconstruido desde la tabla $T$ con el recorrido ganador de `\"11000\"`.",
  },
  {
    id: "tda-aut-04",
    number: 4,
    prompt:
      "Sea $R$ una expresión regular. ¿Cuál de las siguientes afirmaciones es correcta según la definición formal?",
    options: [
      {
        key: "A",
        text: "El lenguaje vacío no es una expresión regular.",
      },
      {
        key: "B",
        text: "La concatenación solo puede aplicarse entre símbolos del alfabeto.",
      },
      {
        key: "C",
        text: "Si $R_1$ y $R_2$ son expresiones regulares, entonces $R_1 \\cup R_2$ también es una expresión regular.",
      },
      {
        key: "D",
        text: "Toda expresión regular debe contener al menos un símbolo del alfabeto $\\Sigma$.",
      },
    ],
    correctKey: "C",
    justification:
      "La definición inductiva incluye $\\emptyset$ y $\\varepsilon$ como casos base (descartando **A** y **D**) y cierra bajo unión $(R_1 \\cup R_2)$, concatenación $(R_1 \\circ R_2)$ y estrella $(R_1^*)$ para cualquier expresión regular (descartando **B**).",
    solutionDiagramHtml: P4_SOLUTION_SVG,
    solutionDiagramCaption:
      "Casos base y reglas de cierre inductivo de las expresiones regulares.",
  },
  {
    id: "tda-aut-05",
    number: 5,
    prompt:
      "Un autómata finito determinístico $M$ se define formalmente como una 5-tupla $(Q, \\Sigma, T, q_0, F)$. ¿Cuál de las siguientes afirmaciones es correcta?",
    options: [
      {
        key: "A",
        text: "$\\Sigma$ representa el conjunto de estados finales del autómata.",
      },
      {
        key: "B",
        text: "$q_0$ es el conjunto de estados iniciales del autómata.",
      },
      {
        key: "C",
        text: "$F$ es el estado final del autómata.",
      },
      {
        key: "D",
        text: "$T$ es la función de transición que, dado un estado y un símbolo del alfabeto, devuelve un único estado.",
      },
    ],
    correctKey: "D",
    justification:
      "En un AFD, $T : Q \\times \\Sigma \\to Q$ asigna exactamente un único estado siguiente. $\\Sigma$ es el alfabeto, $q_0 \\in Q$ es un único estado inicial y $F \\subseteq Q$ es el conjunto de estados de aceptación.",
    solutionDiagramHtml: P5_SOLUTION_SVG,
    solutionDiagramCaption:
      "Rol de cada componente en la 5-tupla $(Q, \\Sigma, T, q_0, F)$ de un AFD.",
  },
  {
    id: "tda-aut-06",
    number: 6,
    prompt:
      "Dado el siguiente gráfico que muestra cómo un autómata finito determinístico procesa una palabra, indicar cuál de las siguientes opciones es correcta, sabiendo que el alfabeto del mismo es $\\{0, 1\\}$:",
    promptDiagramHtml: P6_PROMPT_SVG,
    promptDiagramCaption:
      "AFD sobre $\\Sigma = \\{0, 1\\}$ con estado inicial $q_0$ y aceptación en $q_3$.",
    options: [
      { key: "A", text: "Las palabras aceptadas deben terminar con `0`" },
      { key: "B", text: "Las palabras aceptadas deben terminar con `1`" },
      { key: "C", text: "$\\varepsilon$ es aceptada por el autómata" },
      { key: "D", text: "No es determinístico" },
    ],
    correctKey: "A",
    justification:
      "El único estado de aceptación es $q_3$ ($q_0 \\notin F$, así que $\\varepsilon$ no se acepta) y las dos únicas transiciones que llegan a $q_3$ ($q_2 \\xrightarrow{0} q_3$ y $q_3 \\xrightarrow{0} q_3$) están etiquetadas con `0`.",
    solutionDiagramHtml: P6_SOLUTION_SVG,
    solutionDiagramCaption:
      "Todas las transiciones entrantes a $q_3$ leen `0`; leer `1` desde $q_3$ retorna a $q_1$.",
  },
  {
    id: "tda-aut-07",
    number: 7,
    prompt:
      "Dado un autómata finito no determinístico representado mediante el siguiente gráfico, ¿cuántos estados distintos tendría el autómata determinístico equivalente?",
    promptDiagramHtml: P7_PROMPT_SVG,
    promptDiagramCaption:
      "AFND-ε con estado inicial $q_0$ y aceptación en $q_3$.",
    options: [
      {
        key: "A",
        text: "No es posible convertir un autómata no determinístico en determinístico",
      },
      { key: "B", text: "5 estados" },
      { key: "C", text: "3 estados" },
      { key: "D", text: "4 estados" },
    ],
    correctKey: "D",
    justification:
      "El AFND reconoce $L = 1(0 \\cup 1)(0 \\cup 1)^*$ (cadenas que empiezan con `1` y tienen longitud $\\ge 2$). Su **AFD mínimo completo** tiene exactamente **4 estados**: $S_0 = \\{q_0\\}$ (inicial), $S_1 = \\{q_0, q_1\\}$ (tras el primer `1`), $S_{\\text{ok}}$ (sumidero de aceptación que colapsa los subconjuntos equivalentes $\\{q_2, q_3\\}$, $\\{q_0, q_1, q_2, q_3\\}$ y $\\{q_3\\}$) y $\\emptyset$ (estado trampa si empieza en `0`).",
    solutionDiagramHtml: P7_SOLUTION_SVG,
    solutionDiagramCaption:
      "AFD mínimo completo de 4 estados equivalente al AFND dado (respuesta oficial de la autoevaluación).",
  },
  {
    id: "tda-aut-08",
    number: 8,
    prompt:
      "¿Es la siguiente expresión regular? $A = \\{10^n \\mid n \\ge 0\\}$, donde $0^n$ representa la concatenación de $n$ copias del símbolo `0`.",
    options: [
      {
        key: "A",
        text: "Sí, porque `1` es regular y `0` es regular y la unión de ambas también lo es.",
      },
      {
        key: "B",
        text: "Sí, porque `1` es regular, `0` es regular, $0^n$ es regular por la estrella, y la concatenación de expresiones regulares es regular.",
      },
      { key: "C", text: "No es una expresión regular." },
      {
        key: "D",
        text: "Sí, porque `1` lo es y con eso ya es suficiente.",
      },
    ],
    correctKey: "B",
    justification:
      "$A = \\{10^n \\mid n \\ge 0\\}$ equivale a la expresión regular $1 \\circ 0^*$: `1` y `0` son regulares por caso base, $0^*$ es regular por la estrella de Kleene y $1 \\circ 0^*$ es regular por clausura bajo concatenación.",
    solutionDiagramHtml: P8_SOLUTION_SVG,
    solutionDiagramCaption:
      "Construcción de $1 \\circ 0^*$ por estrella + concatenación y su AFD equivalente.",
  },
  {
    id: "tda-aut-09",
    number: 9,
    prompt:
      "Sea $Q$ el conjunto de estados de un autómata finito. ¿En cuál de las siguientes situaciones aparece el power set $\\mathcal{P}(Q)$?",
    options: [
      { key: "A", text: "En la definición del alfabeto del autómata" },
      {
        key: "B",
        text: "En la definición de la función de transición de un autómata finito no determinístico, porque desde un estado y un símbolo se puede llegar a un conjunto de estados.",
      },
      {
        key: "C",
        text: "En la definición de la función de transición de un autómata finito determinístico.",
      },
      {
        key: "D",
        text: "En la definición del conjunto de estados finales.",
      },
    ],
    correctKey: "B",
    justification:
      "En un AFND, $T : Q \\times (\\Sigma \\cup \\{\\varepsilon\\}) \\to \\mathcal{P}(Q)$, donde $\\mathcal{P}(Q)$ (conjunto potencia de $Q$) representa todos los subconjuntos posibles de estados destino a los que puede bifurcar la máquina.",
    solutionDiagramHtml: P9_SOLUTION_SVG,
    solutionDiagramCaption:
      "Diferencia en el codominio de $T$: un estado en AFD vs. un subconjunto $\\in \\mathcal{P}(Q)$ en AFND.",
  },
  {
    id: "tda-aut-10",
    number: 10,
    prompt: "Los autómatas finitos permiten:",
    options: [
      {
        key: "A",
        text: "1 y solo 1 estado inicial para autómatas determinísticos y 1 o más estados iniciales para autómatas no determinísticos.",
      },
      {
        key: "B",
        text: "1 o más estados iniciales para autómatas determinísticos y no determinísticos.",
      },
      {
        key: "C",
        text: "1 y solo 1 estado inicial para autómatas determinísticos y no determinísticos.",
      },
      {
        key: "D",
        text: "1 y solo 1 estado inicial para autómatas no determinísticos y 1 o más estados iniciales para autómatas determinísticos.",
      },
    ],
    correctKey: "C",
    justification:
      "En la definición formal $(Q, \\Sigma, T, q_0, F)$ tanto de AFD como de AFND, $q_0 \\in Q$ es **un único estado inicial**. Lo que puede tener $0, 1$ o más elementos es $F \\subseteq Q$.",
    solutionDiagramHtml: P10_SOLUTION_SVG,
    solutionDiagramCaption:
      "Comparación de cardinalidades en la 5-tupla formal de AFD y AFND.",
  },
];

export const TDA_AUTOMATAS_EVAL_QUESTIONS: CompiledMcqItem[] = RAW_QUESTIONS.map(
  (q) => ({
    id: q.id,
    number: q.number,
    promptHtml: compileText(q.prompt),
    promptDiagramHtml: q.promptDiagramHtml,
    promptDiagramCaption: q.promptDiagramCaption
      ? compileText(q.promptDiagramCaption)
      : undefined,
    options: q.options.map((opt) => ({
      key: opt.key,
      html: compileText(opt.text),
    })),
    correctKey: q.correctKey,
    justificationHtml: compileText(q.justification),
    solutionDiagramHtml: q.solutionDiagramHtml,
    solutionDiagramCaption: q.solutionDiagramCaption
      ? compileText(q.solutionDiagramCaption)
      : undefined,
  }),
);
