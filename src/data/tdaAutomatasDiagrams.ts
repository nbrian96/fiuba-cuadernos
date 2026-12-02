function defsMarkers(prefix: string): string {
  return `
  <defs>
    <marker id="${prefix}-edge" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--text-muted)" />
    </marker>
    <marker id="${prefix}-hl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--success)" />
    </marker>
    <marker id="${prefix}-acc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--accent)" />
    </marker>
    <marker id="${prefix}-rej" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--danger)" />
    </marker>
    <marker id="${prefix}-mut" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--border-strong)" />
    </marker>
  </defs>`;
}

export const P1_PROMPT_SVG = `<svg class="automaton-svg" viewBox="0 0 560 270" width="560" height="270" role="img" aria-label="AFND con transición épsilon de estados 0, 1, 2 y 3 (aceptación)">
  ${defsMarkers("p1p")}
  <!-- Flecha inicial a 0 -->
  <line x1="28" y1="140" x2="66" y2="140" class="aut-edge--accent" marker-end="url(#p1p-acc)" />

  <!-- Loop 0 -> 0 con 1 -->
  <path d="M 76 122 C 58 84, 118 84, 100 122" class="aut-edge" marker-end="url(#p1p-edge)" />
  <text x="88" y="76" class="aut-label" text-anchor="middle">1</text>

  <!-- 0 -> 1 con 1 (curva superior) -->
  <path d="M 105 123 Q 160 66 240 52" class="aut-edge" marker-end="url(#p1p-edge)" />
  <text x="158" y="75" class="aut-label" text-anchor="middle">1</text>

  <!-- 1 -> 0 con 0 (curva inferior) -->
  <path d="M 244 63 Q 190 116 109 134" class="aut-edge" marker-end="url(#p1p-edge)" />
  <text x="192" y="114" class="aut-label" text-anchor="middle">0</text>

  <!-- 0 -> 2 con 0 -->
  <path d="M 108 150 L 240 212" class="aut-edge" marker-end="url(#p1p-edge)" />
  <text x="162" y="198" class="aut-label" text-anchor="middle">0</text>

  <!-- 2 -> 1 con 0, 1 -->
  <path d="M 262 198 L 262 72" class="aut-edge" marker-end="url(#p1p-edge)" />
  <text x="247" y="132" class="aut-label" text-anchor="middle">0</text>
  <text x="247" y="149" class="aut-label" text-anchor="middle">1</text>

  <!-- 1 -> 3 con 1, ε -->
  <path d="M 282 58 L 414 126" class="aut-edge" marker-end="url(#p1p-edge)" />
  <text x="358" y="76" class="aut-label" text-anchor="middle">1</text>
  <text x="366" y="93" class="aut-label" text-anchor="middle">ε</text>

  <!-- 2 -> 3 con 0 (curva superior) -->
  <path d="M 282 212 Q 352 175 412 148" class="aut-edge" marker-end="url(#p1p-edge)" />
  <text x="342" y="168" class="aut-label" text-anchor="middle">0</text>

  <!-- 3 -> 2 con 0 (curva inferior) -->
  <path d="M 418 155 Q 368 205 284 222" class="aut-edge" marker-end="url(#p1p-edge)" />
  <text x="368" y="212" class="aut-label" text-anchor="middle">0</text>

  <!-- Nodos -->
  <circle cx="88" cy="140" r="22" class="aut-node" />
  <text x="88" y="140" class="aut-state-text">0</text>

  <circle cx="262" cy="48" r="22" class="aut-node" />
  <text x="262" y="48" class="aut-state-text">1</text>

  <circle cx="262" cy="222" r="22" class="aut-node" />
  <text x="262" y="222" class="aut-state-text">2</text>

  <circle cx="436" cy="140" r="22" class="aut-node--accept" />
  <circle cx="436" cy="140" r="17" class="aut-node--accept" />
  <text x="436" y="140" class="aut-state-text">3</text>
</svg>`;

export const P1_SOLUTION_SVG = `<svg class="automaton-svg" viewBox="0 0 640 165" width="640" height="165" role="img" aria-label="Traza de conjuntos alcanzables para 1010 terminando en {0, 2} sin estado de aceptación 3">
  ${defsMarkers("p1s")}
  <text x="16" y="22" class="aut-title">Traza de subconjuntos para "1010" (aplicando clausura-ε en cada paso):</text>

  <rect x="16" y="40" width="76" height="44" rx="6" class="aut-box" />
  <text x="54" y="62" class="aut-state-text">{0}</text>

  <line x1="92" y1="62" x2="128" y2="62" class="aut-edge--accent" marker-end="url(#p1s-acc)" />
  <text x="110" y="52" class="aut-label" text-anchor="middle">1</text>

  <rect x="130" y="40" width="94" height="44" rx="6" class="aut-box--highlight" />
  <text x="177" y="62" class="aut-state-text">{0, 1, 3}</text>

  <line x1="224" y1="62" x2="260" y2="62" class="aut-edge" marker-end="url(#p1s-edge)" />
  <text x="242" y="52" class="aut-label" text-anchor="middle">0</text>

  <rect x="262" y="40" width="84" height="44" rx="6" class="aut-box" />
  <text x="304" y="62" class="aut-state-text">{0, 2}</text>

  <line x1="346" y1="62" x2="382" y2="62" class="aut-edge--accent" marker-end="url(#p1s-acc)" />
  <text x="364" y="52" class="aut-label" text-anchor="middle">1</text>

  <rect x="384" y="40" width="94" height="44" rx="6" class="aut-box--highlight" />
  <text x="431" y="62" class="aut-state-text">{0, 1, 3}</text>

  <line x1="478" y1="62" x2="514" y2="62" class="aut-edge--reject" marker-end="url(#p1s-rej)" />
  <text x="496" y="52" class="aut-label--reject" text-anchor="middle">0</text>

  <rect x="516" y="40" width="106" height="44" rx="6" class="aut-box--reject" />
  <text x="569" y="56" class="aut-state-text">{0, 2}</text>
  <text x="569" y="74" class="aut-label--reject" text-anchor="middle">3 ∉ {0,2} ✕</text>

  <text x="16" y="114" class="aut-sub">• Las otras opciones sí alcanzan el estado de aceptación 3:</text>
  <text x="26" y="134" class="aut-sub">0000: 0 → 2 → 3 → 2 → 3 ✓   |   1100: 0 → 0 → 0 → 2 → 3 ✓   |   0100: 0 → 2 → 1 →ε 3 → 2 → 3 ✓</text>
</svg>`;

export const P2_SOLUTION_SVG = `<svg class="automaton-svg" viewBox="0 0 660 230" width="660" height="230" role="img" aria-label="AFD de intersección para palabras que empiezan con 1 y tienen a lo sumo un 0, resaltando el camino de 110">
  ${defsMarkers("p2s")}
  <text x="16" y="22" class="aut-title">AFD para L = { w | empieza con '1' y tiene ≤ 1 cero } — Camino de "110":</text>

  <!-- Inicial -> q0 -->
  <line x1="24" y1="100" x2="64" y2="100" class="aut-edge--highlight" marker-end="url(#p2s-hl)" />

  <!-- q0 -> q1 con 1 (camino ganador) -->
  <line x1="110" y1="100" x2="216" y2="100" class="aut-edge--highlight" marker-end="url(#p2s-hl)" />
  <text x="163" y="89" class="aut-label--highlight" text-anchor="middle">1</text>

  <!-- Loop q1 con 1 -->
  <path d="M 228 80 C 210 42, 270 42, 252 80" class="aut-edge--highlight" marker-end="url(#p2s-hl)" />
  <text x="240" y="42" class="aut-label--highlight" text-anchor="middle">1</text>

  <!-- q1 -> q2 con 0 (camino ganador) -->
  <line x1="262" y1="100" x2="368" y2="100" class="aut-edge--highlight" marker-end="url(#p2s-hl)" />
  <text x="315" y="89" class="aut-label--highlight" text-anchor="middle">0</text>

  <!-- Loop q2 con 1 -->
  <path d="M 380 80 C 362 42, 422 42, 404 80" class="aut-edge" marker-end="url(#p2s-edge)" />
  <text x="392" y="42" class="aut-label" text-anchor="middle">1</text>

  <!-- q0 -> err con 0 -->
  <path d="M 106 114 L 218 182" class="aut-edge--muted" marker-end="url(#p2s-mut)" />
  <text x="150" y="162" class="aut-label" text-anchor="middle">0</text>

  <!-- q2 -> err con 0 -->
  <path d="M 374 114 L 262 182" class="aut-edge--muted" marker-end="url(#p2s-mut)" />
  <text x="330" y="162" class="aut-label" text-anchor="middle">0 (2° cero)</text>

  <!-- Nodos -->
  <circle cx="88" cy="100" r="22" class="aut-node--highlight" />
  <text x="88" y="100" class="aut-state-text">q0</text>

  <circle cx="240" cy="100" r="22" class="aut-node--highlight" />
  <circle cx="240" cy="100" r="17" class="aut-node--highlight" />
  <text x="240" y="100" class="aut-state-text">q1</text>
  <text x="240" y="135" class="aut-sub" text-anchor="middle">0 ceros</text>

  <circle cx="392" cy="100" r="22" class="aut-node--highlight" />
  <circle cx="392" cy="100" r="17" class="aut-node--highlight" />
  <text x="392" y="100" class="aut-state-text">q2</text>
  <text x="392" y="135" class="aut-sub" text-anchor="middle">1 cero ✓</text>

  <circle cx="240" cy="192" r="20" class="aut-node--reject" />
  <text x="240" y="192" class="aut-state-text">err</text>

  <text x="442" y="96" class="aut-label--highlight">"110": q0→q1→q1→q2 ✓</text>
  <text x="442" y="116" class="aut-sub">"1001", "1010": 2 ceros ✕</text>
  <text x="442" y="134" class="aut-sub">"011": empieza con 0 ✕</text>
</svg>`;

export const P3_PROMPT_SVG = `<svg class="automaton-svg" viewBox="0 0 460 155" width="460" height="155" role="img" aria-label="Tabla de transiciones T del autómata M sobre {0, 1} con aceptación F={q3}">
  <rect x="20" y="12" width="420" height="132" rx="6" class="aut-box" />
  <line x1="20" y1="42" x2="440" y2="42" stroke="var(--border-strong)" stroke-width="1.5" />
  <line x1="160" y1="12" x2="160" y2="144" stroke="var(--border-subtle)" stroke-width="1.2" />
  <line x1="300" y1="12" x2="300" y2="144" stroke="var(--border-subtle)" stroke-width="1.2" />

  <text x="90" y="31" class="aut-title" text-anchor="middle">Estado</text>
  <text x="230" y="31" class="aut-title" text-anchor="middle">T(q, 0)</text>
  <text x="370" y="31" class="aut-title" text-anchor="middle">T(q, 1)</text>

  <text x="90" y="63" class="aut-label" text-anchor="middle">→ q_0 (inicial)</text>
  <text x="230" y="63" class="aut-label" text-anchor="middle">q_1</text>
  <text x="370" y="63" class="aut-label" text-anchor="middle">q_1</text>

  <text x="90" y="88" class="aut-label" text-anchor="middle">q_1</text>
  <text x="230" y="88" class="aut-label" text-anchor="middle">q_2</text>
  <text x="370" y="88" class="aut-label" text-anchor="middle">q_1</text>

  <text x="90" y="113" class="aut-label" text-anchor="middle">q_2</text>
  <text x="230" y="113" class="aut-label" text-anchor="middle">q_3</text>
  <text x="370" y="113" class="aut-label" text-anchor="middle">q_1</text>

  <text x="90" y="137" class="aut-label--highlight" text-anchor="middle">* q_3 (acept.)</text>
  <text x="230" y="137" class="aut-label" text-anchor="middle">q_3</text>
  <text x="370" y="137" class="aut-label" text-anchor="middle">q_1</text>
</svg>`;

export const P3_SOLUTION_SVG = `<svg class="automaton-svg" viewBox="0 0 600 215" width="600" height="215" role="img" aria-label="Grafo del AFD de la pregunta 3 resaltando el camino aceptado para 11000">
  ${defsMarkers("p3s")}
  <text x="16" y="22" class="aut-title">Grafo del AFD M y recorrido ganador de "11000":</text>

  <!-- Inicial -> q0 -->
  <line x1="20" y1="110" x2="58" y2="110" class="aut-edge--highlight" marker-end="url(#p3s-hl)" />

  <!-- q0 -> q1 con 0, 1 -->
  <line x1="104" y1="110" x2="188" y2="110" class="aut-edge--highlight" marker-end="url(#p3s-hl)" />
  <text x="146" y="99" class="aut-label--highlight" text-anchor="middle">0, 1</text>

  <!-- Loop q1 con 1 -->
  <path d="M 200 90 C 182 52, 242 52, 224 90" class="aut-edge--highlight" marker-end="url(#p3s-hl)" />
  <text x="212" y="52" class="aut-label--highlight" text-anchor="middle">1</text>

  <!-- q1 -> q2 con 0 -->
  <line x1="234" y1="110" x2="328" y2="110" class="aut-edge--highlight" marker-end="url(#p3s-hl)" />
  <text x="281" y="99" class="aut-label--highlight" text-anchor="middle">0</text>

  <!-- q2 -> q1 con 1 (curva abajo) -->
  <path d="M 336 126 Q 281 172 226 126" class="aut-edge--muted" marker-end="url(#p3s-mut)" />
  <text x="281" y="166" class="aut-label" text-anchor="middle">1</text>

  <!-- q2 -> q3 con 0 -->
  <line x1="374" y1="110" x2="468" y2="110" class="aut-edge--highlight" marker-end="url(#p3s-hl)" />
  <text x="421" y="99" class="aut-label--highlight" text-anchor="middle">0</text>

  <!-- Loop q3 con 0 -->
  <path d="M 480 90 C 462 52, 522 52, 504 90" class="aut-edge--highlight" marker-end="url(#p3s-hl)" />
  <text x="492" y="52" class="aut-label--highlight" text-anchor="middle">0</text>

  <!-- q3 -> q1 con 1 (curva grande abajo) -->
  <path d="M 476 128 Q 352 204 224 128" class="aut-edge--muted" marker-end="url(#p3s-mut)" />
  <text x="352" y="192" class="aut-label" text-anchor="middle">1</text>

  <!-- Nodos -->
  <circle cx="82" cy="110" r="22" class="aut-node--highlight" />
  <text x="82" y="110" class="aut-state-text">q0</text>

  <circle cx="212" cy="110" r="22" class="aut-node--highlight" />
  <text x="212" y="110" class="aut-state-text">q1</text>

  <circle cx="352" cy="110" r="22" class="aut-node--highlight" />
  <text x="352" y="110" class="aut-state-text">q2</text>

  <circle cx="492" cy="110" r="22" class="aut-node--highlight" />
  <circle cx="492" cy="110" r="17" class="aut-node--highlight" />
  <text x="492" y="110" class="aut-state-text">q3</text>
</svg>`;

export const P4_SOLUTION_SVG = `<svg class="automaton-svg" viewBox="0 0 600 175" width="600" height="175" role="img" aria-label="Definición inductiva de expresiones regulares: casos base y operaciones de cierre">
  ${defsMarkers("p4s")}
  <text x="16" y="22" class="aut-title">Definición formal (inductiva) de Expresión Regular:</text>

  <rect x="20" y="38" width="210" height="118" rx="6" class="aut-box" />
  <text x="125" y="60" class="aut-title" text-anchor="middle">1. Casos Base</text>
  <text x="36" y="86" class="aut-label">• a ∈ Σ (un símbolo)</text>
  <text x="36" y="110" class="aut-label">• ε (cadena vacía)</text>
  <text x="36" y="134" class="aut-label">• ∅ (lenguaje vacío)</text>

  <line x1="234" y1="97" x2="294" y2="97" class="aut-edge--accent" marker-end="url(#p4s-acc)" />

  <rect x="298" y="38" width="282" height="118" rx="6" class="aut-box--highlight" />
  <text x="439" y="60" class="aut-title" text-anchor="middle">2. Paso Inductivo (si R1, R2 son ER)</text>
  <text x="316" y="86" class="aut-label--highlight">• Unión: (R1 ∪ R2) ✓</text>
  <text x="316" y="110" class="aut-label">• Concatenación: (R1 ∘ R2)</text>
  <text x="316" y="134" class="aut-label">• Estrella de Kleene: (R1*)</text>
</svg>`;

export const P5_SOLUTION_SVG = `<svg class="automaton-svg" viewBox="0 0 620 140" width="620" height="140" role="img" aria-label="Anatomía de la 5-tupla formal de un AFD (Q, Sigma, T, q0, F)">
  <text x="16" y="22" class="aut-title">Anatomía de la 5-tupla formal de un AFD: M = (Q, Σ, T, q0, F)</text>

  <rect x="16" y="40" width="106" height="80" rx="6" class="aut-box" />
  <text x="69" y="62" class="aut-state-text">Q</text>
  <text x="69" y="86" class="aut-sub" text-anchor="middle">Conjunto finito</text>
  <text x="69" y="102" class="aut-sub" text-anchor="middle">de estados</text>

  <rect x="132" y="40" width="106" height="80" rx="6" class="aut-box" />
  <text x="185" y="62" class="aut-state-text">Σ</text>
  <text x="185" y="86" class="aut-sub" text-anchor="middle">Alfabeto finito</text>
  <text x="185" y="102" class="aut-sub" text-anchor="middle">de entrada</text>

  <rect x="248" y="40" width="136" height="80" rx="6" class="aut-box--highlight" />
  <text x="316" y="62" class="aut-label--highlight" text-anchor="middle">T : Q × Σ → Q</text>
  <text x="316" y="86" class="aut-sub" text-anchor="middle">Devuelve UN único</text>
  <text x="316" y="102" class="aut-sub" text-anchor="middle">estado siguiente ✓</text>

  <rect x="394" y="40" width="104" height="80" rx="6" class="aut-box" />
  <text x="446" y="62" class="aut-state-text">q0 ∈ Q</text>
  <text x="446" y="86" class="aut-sub" text-anchor="middle">Único estado</text>
  <text x="446" y="102" class="aut-sub" text-anchor="middle">inicial</text>

  <rect x="508" y="40" width="96" height="80" rx="6" class="aut-box" />
  <text x="556" y="62" class="aut-state-text">F ⊆ Q</text>
  <text x="556" y="86" class="aut-sub" text-anchor="middle">Conjunto de</text>
  <text x="556" y="102" class="aut-sub" text-anchor="middle">aceptación</text>
</svg>`;

export const P6_PROMPT_SVG = `<svg class="automaton-svg" viewBox="0 0 540 250" width="540" height="250" role="img" aria-label="AFD de estados q0, q1, q2 y q3 (aceptación) sobre el alfabeto {0, 1}">
  ${defsMarkers("p6p")}
  <!-- Inicial -> q0 -->
  <line x1="22" y1="68" x2="58" y2="68" class="aut-edge--accent" marker-end="url(#p6p-acc)" />

  <!-- q0 -> q1 con 0, 1 -->
  <line x1="104" y1="68" x2="210" y2="68" class="aut-edge" marker-end="url(#p6p-edge)" />
  <text x="157" y="46" class="aut-label" text-anchor="middle">1</text>
  <text x="157" y="62" class="aut-label" text-anchor="middle">0</text>

  <!-- q1 -> q2 con 0, 1 -->
  <line x1="256" y1="68" x2="378" y2="68" class="aut-edge" marker-end="url(#p6p-edge)" />
  <text x="317" y="46" class="aut-label" text-anchor="middle">1</text>
  <text x="317" y="62" class="aut-label" text-anchor="middle">0</text>

  <!-- Loop q2 con 1 -->
  <path d="M 390 48 C 372 10, 432 10, 414 48" class="aut-edge" marker-end="url(#p6p-edge)" />
  <text x="402" y="14" class="aut-label" text-anchor="middle">1</text>

  <!-- q2 -> q3 con 0 -->
  <line x1="384" y1="82" x2="176" y2="188" class="aut-edge" marker-end="url(#p6p-edge)" />
  <text x="292" y="148" class="aut-label" text-anchor="middle">0</text>

  <!-- Loop q3 con 0 -->
  <path d="M 140 182 C 122 144, 182 144, 164 182" class="aut-edge" marker-end="url(#p6p-edge)" />
  <text x="152" y="146" class="aut-label" text-anchor="middle">0</text>

  <!-- q3 -> q1 con 1 -->
  <line x1="164" y1="184" x2="222" y2="88" class="aut-edge" marker-end="url(#p6p-edge)" />
  <text x="180" y="132" class="aut-label" text-anchor="middle">1</text>

  <!-- Nodos -->
  <circle cx="82" cy="68" r="22" class="aut-node" />
  <text x="82" y="68" class="aut-state-text">q0</text>

  <circle cx="234" cy="68" r="22" class="aut-node" />
  <text x="234" y="68" class="aut-state-text">q1</text>

  <circle cx="402" cy="68" r="22" class="aut-node" />
  <text x="402" y="68" class="aut-state-text">q2</text>

  <circle cx="152" cy="202" r="22" class="aut-node--accept" />
  <circle cx="152" cy="202" r="17" class="aut-node--accept" />
  <text x="152" y="202" class="aut-state-text">q3</text>
</svg>`;

export const P6_SOLUTION_SVG = `<svg class="automaton-svg" viewBox="0 0 540 255" width="540" height="255" role="img" aria-label="Solución del AFD: todas las transiciones entrantes al estado de aceptación q3 están etiquetadas con 0">
  ${defsMarkers("p6s")}
  <text x="16" y="22" class="aut-title">Todas las aristas que llegan a q3 (único estado final) llevan '0':</text>

  <line x1="22" y1="84" x2="58" y2="84" class="aut-edge--muted" marker-end="url(#p6s-mut)" />
  <line x1="104" y1="84" x2="210" y2="84" class="aut-edge--muted" marker-end="url(#p6s-mut)" />
  <text x="157" y="76" class="aut-sub" text-anchor="middle">0, 1</text>

  <line x1="256" y1="84" x2="378" y2="84" class="aut-edge--muted" marker-end="url(#p6s-mut)" />
  <text x="317" y="76" class="aut-sub" text-anchor="middle">0, 1</text>

  <path d="M 390 64 C 372 28, 432 28, 414 64" class="aut-edge--muted" marker-end="url(#p6s-mut)" />
  <text x="402" y="34" class="aut-sub" text-anchor="middle">1</text>

  <!-- q2 -> q3 con 0 (RESALTADO) -->
  <line x1="384" y1="98" x2="176" y2="196" class="aut-edge--highlight" marker-end="url(#p6s-hl)" />
  <text x="304" y="164" class="aut-label--highlight" text-anchor="start">0 ✓</text>

  <!-- Loop q3 con 0 (RESALTADO, hacia la izquierda) -->
  <path d="M 132 198 C 92 180, 92 240, 132 222" class="aut-edge--highlight" marker-end="url(#p6s-hl)" />
  <text x="88" y="214" class="aut-label--highlight" text-anchor="end">0 ✓</text>

  <!-- q3 -> q1 con 1 (SALIDA) -->
  <line x1="164" y1="190" x2="222" y2="104" class="aut-edge--reject" marker-end="url(#p6s-rej)" />
  <text x="178" y="138" class="aut-label--reject" text-anchor="end">1 (sale)</text>

  <circle cx="82" cy="84" r="20" class="aut-node--muted" />
  <text x="82" y="84" class="aut-state-text">q0</text>

  <circle cx="234" cy="84" r="20" class="aut-node--muted" />
  <text x="234" y="84" class="aut-state-text">q1</text>

  <circle cx="402" cy="84" r="20" class="aut-node--muted" />
  <text x="402" y="84" class="aut-state-text">q2</text>

  <circle cx="152" cy="210" r="22" class="aut-node--highlight" />
  <circle cx="152" cy="210" r="17" class="aut-node--highlight" />
  <text x="152" y="210" class="aut-state-text">q3</text>
</svg>`;

export const P7_PROMPT_SVG = `<svg class="automaton-svg" viewBox="0 0 560 155" width="560" height="155" role="img" aria-label="AFND con transición épsilon de q0 a q3">
  ${defsMarkers("p7p")}
  <!-- Inicial -> q0 -->
  <line x1="22" y1="98" x2="62" y2="98" class="aut-edge--accent" marker-end="url(#p7p-acc)" />

  <!-- Loop q0 con 1 -->
  <path d="M 74 78 C 56 38, 116 38, 98 78" class="aut-edge" marker-end="url(#p7p-edge)" />
  <text x="86" y="40" class="aut-label" text-anchor="middle">1</text>

  <!-- q0 -> q1 con 1 -->
  <line x1="108" y1="98" x2="188" y2="98" class="aut-edge" marker-end="url(#p7p-edge)" />
  <text x="148" y="86" class="aut-label" text-anchor="middle">1</text>

  <!-- q1 -> q2 con 0, 1 -->
  <line x1="234" y1="98" x2="314" y2="98" class="aut-edge" marker-end="url(#p7p-edge)" />
  <text x="274" y="70" class="aut-label" text-anchor="middle">0</text>
  <text x="274" y="87" class="aut-label" text-anchor="middle">1</text>

  <!-- q2 -> q3 con 0, ε -->
  <line x1="360" y1="98" x2="440" y2="98" class="aut-edge" marker-end="url(#p7p-edge)" />
  <text x="400" y="70" class="aut-label" text-anchor="middle">0</text>
  <text x="400" y="87" class="aut-label" text-anchor="middle">ε</text>

  <!-- Loop q3 con 0, 1 -->
  <path d="M 454 78 C 436 38, 496 38, 478 78" class="aut-edge" marker-end="url(#p7p-edge)" />
  <text x="466" y="24" class="aut-label" text-anchor="middle">1</text>
  <text x="466" y="40" class="aut-label" text-anchor="middle">0</text>

  <!-- Nodos -->
  <circle cx="86" cy="98" r="22" class="aut-node" />
  <text x="86" y="98" class="aut-state-text">q0</text>

  <circle cx="212" cy="98" r="22" class="aut-node" />
  <text x="212" y="98" class="aut-state-text">q1</text>

  <circle cx="338" cy="98" r="22" class="aut-node" />
  <text x="338" y="98" class="aut-state-text">q2</text>

  <circle cx="466" cy="98" r="22" class="aut-node--accept" />
  <circle cx="466" cy="98" r="17" class="aut-node--accept" />
  <text x="466" y="98" class="aut-state-text">q3</text>
</svg>`;

export const P7_SOLUTION_SVG = `<svg class="automaton-svg" viewBox="0 0 600 225" width="600" height="225" role="img" aria-label="AFD mínimo completo de 4 estados equivalente al AFND para el lenguaje 1(0|1)(0|1)*">
  ${defsMarkers("p7s")}
  <text x="16" y="22" class="aut-title">AFD mínimo completo (4 estados) para L = 1(0 ∪ 1)(0 ∪ 1)*:</text>

  <!-- Inicial -> S0 -->
  <line x1="22" y1="86" x2="62" y2="86" class="aut-edge--accent" marker-end="url(#p7s-acc)" />

  <!-- S0 -> S1 con 1 -->
  <line x1="110" y1="86" x2="210" y2="86" class="aut-edge--highlight" marker-end="url(#p7s-hl)" />
  <text x="160" y="75" class="aut-label--highlight" text-anchor="middle">1</text>

  <!-- S1 -> Sok con 0, 1 -->
  <line x1="262" y1="86" x2="362" y2="86" class="aut-edge--highlight" marker-end="url(#p7s-hl)" />
  <text x="312" y="75" class="aut-label--highlight" text-anchor="middle">0, 1</text>

  <!-- Loop Sok con 0, 1 -->
  <path d="M 378 64 C 360 28, 420 28, 402 64" class="aut-edge--highlight" marker-end="url(#p7s-hl)" />
  <text x="390" y="32" class="aut-label--highlight" text-anchor="middle">0, 1</text>

  <!-- S0 -> Serr con 0 -->
  <line x1="98" y1="106" x2="162" y2="164" class="aut-edge--reject" marker-end="url(#p7s-rej)" />
  <text x="116" y="148" class="aut-label--reject" text-anchor="middle">0</text>

  <!-- Loop Serr con 0, 1 (hacia la izquierda) -->
  <path d="M 154 174 C 118 158, 118 206, 154 190" class="aut-edge--reject" marker-end="url(#p7s-rej)" />
  <text x="112" y="186" class="aut-label--reject" text-anchor="end">0, 1</text>

  <!-- Nodos -->
  <circle cx="86" cy="86" r="22" class="aut-node" />
  <text x="86" y="86" class="aut-state-text">S0</text>
  <text x="86" y="118" class="aut-sub" text-anchor="middle">{q0}</text>

  <circle cx="236" cy="86" r="22" class="aut-node" />
  <text x="236" y="86" class="aut-state-text">S1</text>
  <text x="236" y="118" class="aut-sub" text-anchor="middle">{q0, q1}</text>

  <circle cx="390" cy="86" r="22" class="aut-node--highlight" />
  <circle cx="390" cy="86" r="17" class="aut-node--highlight" />
  <text x="390" y="86" class="aut-state-text">Sok</text>
  <text x="440" y="82" class="aut-sub">Colapsa {q2,q3},</text>
  <text x="440" y="98" class="aut-sub">{q0,q1,q2,q3} y {q3}</text>

  <circle cx="176" cy="182" r="22" class="aut-node--reject" />
  <text x="176" y="182" class="aut-state-text">∅</text>
  <text x="210" y="186" class="aut-sub" text-anchor="start">Estado trampa (empieza en 0)</text>
</svg>`;

export const P8_SOLUTION_SVG = `<svg class="automaton-svg" viewBox="0 0 650 165" width="650" height="165" role="img" aria-label="Construcción de A = {10^n} como expresión regular 1 ∘ 0* y su AFD">
  ${defsMarkers("p8s")}
  <text x="16" y="22" class="aut-title">Composición inductiva de A = { 10ⁿ | n ≥ 0 } = 1 ∘ 0*:</text>

  <!-- Árbol de composición -->
  <rect x="20" y="42" width="84" height="36" rx="6" class="aut-box" />
  <text x="62" y="60" class="aut-state-text">1 (base)</text>

  <rect x="20" y="102" width="84" height="36" rx="6" class="aut-box" />
  <text x="62" y="120" class="aut-state-text">0 (base)</text>

  <line x1="104" y1="120" x2="140" y2="120" class="aut-edge--accent" marker-end="url(#p8s-acc)" />
  <rect x="144" y="102" width="120" height="36" rx="6" class="aut-box--highlight" />
  <text x="204" y="120" class="aut-label--highlight" text-anchor="middle">0* (estrella)</text>

  <line x1="104" y1="60" x2="292" y2="82" class="aut-edge--highlight" marker-end="url(#p8s-hl)" />
  <line x1="264" y1="120" x2="292" y2="96" class="aut-edge--highlight" marker-end="url(#p8s-hl)" />

  <rect x="296" y="68" width="146" height="44" rx="6" class="aut-box--highlight" />
  <text x="369" y="90" class="aut-label--highlight" text-anchor="middle">1 ∘ 0* (concat.)</text>

  <!-- AFD compacto a la derecha -->
  <line x1="464" y1="90" x2="494" y2="90" class="aut-edge--accent" marker-end="url(#p8s-acc)" />
  <circle cx="518" cy="90" r="20" class="aut-node" />
  <text x="518" y="90" class="aut-state-text">q0</text>
  <line x1="538" y1="90" x2="578" y2="90" class="aut-edge--highlight" marker-end="url(#p8s-hl)" />
  <text x="558" y="80" class="aut-label--highlight" text-anchor="middle">1</text>
  <circle cx="602" cy="90" r="20" class="aut-node--highlight" />
  <circle cx="602" cy="90" r="15" class="aut-node--highlight" />
  <text x="602" y="90" class="aut-state-text">q1</text>
  <path d="M 592 72 C 576 38, 628 38, 612 72" class="aut-edge--highlight" marker-end="url(#p8s-hl)" />
  <text x="602" y="38" class="aut-label--highlight" text-anchor="middle">0</text>
</svg>`;

export const P9_SOLUTION_SVG = `<svg class="automaton-svg" viewBox="0 0 600 175" width="600" height="175" role="img" aria-label="Comparativa entre función de transición de AFD hacia Q y de AFND hacia el power set P(Q)">
  ${defsMarkers("p9s")}
  <!-- AFD -->
  <rect x="16" y="16" width="266" height="142" rx="6" class="aut-box" />
  <text x="149" y="38" class="aut-title" text-anchor="middle">AFD: T : Q × Σ → Q</text>
  <circle cx="68" cy="96" r="20" class="aut-node" />
  <text x="68" y="96" class="aut-state-text">q</text>
  <line x1="88" y1="96" x2="180" y2="96" class="aut-edge" marker-end="url(#p9s-edge)" />
  <text x="134" y="85" class="aut-label" text-anchor="middle">a</text>
  <circle cx="204" cy="96" r="20" class="aut-node" />
  <text x="204" y="96" class="aut-state-text">q'</text>
  <text x="149" y="140" class="aut-sub" text-anchor="middle">1 único estado destino</text>

  <!-- AFND -->
  <rect x="306" y="16" width="278" height="142" rx="6" class="aut-box--highlight" />
  <text x="445" y="38" class="aut-title" text-anchor="middle">AFND: T : Q × (Σ ∪ {ε}) → P(Q) ✓</text>
  <circle cx="356" cy="96" r="20" class="aut-node--highlight" />
  <text x="356" y="96" class="aut-state-text">q</text>
  <line x1="376" y1="88" x2="458" y2="68" class="aut-edge--highlight" marker-end="url(#p9s-hl)" />
  <text x="415" y="68" class="aut-label--highlight" text-anchor="middle">a</text>
  <line x1="376" y1="104" x2="458" y2="122" class="aut-edge--highlight" marker-end="url(#p9s-hl)" />
  <text x="415" y="128" class="aut-label--highlight" text-anchor="middle">a</text>
  <circle cx="482" cy="66" r="18" class="aut-node--highlight" />
  <text x="482" y="66" class="aut-state-text">q1</text>
  <circle cx="482" cy="124" r="18" class="aut-node--highlight" />
  <text x="482" y="124" class="aut-state-text">q2</text>
  <text x="540" y="96" class="aut-label--highlight" text-anchor="middle">{q1, q2}</text>
  <text x="540" y="114" class="aut-sub" text-anchor="middle">∈ P(Q)</text>
</svg>`;

export const P10_SOLUTION_SVG = `<svg class="automaton-svg" viewBox="0 0 600 155" width="600" height="155" role="img" aria-label="Comparativa de cardinalidades en AFD y AFND: exactamente 1 estado inicial en ambos">
  <rect x="16" y="14" width="568" height="126" rx="6" class="aut-box" />
  <line x1="16" y1="46" x2="584" y2="46" stroke="var(--border-strong)" stroke-width="1.5" />
  <line x1="210" y1="14" x2="210" y2="140" stroke="var(--border-subtle)" stroke-width="1.2" />
  <line x1="397" y1="14" x2="397" y2="140" stroke="var(--border-subtle)" stroke-width="1.2" />

  <text x="113" y="34" class="aut-title" text-anchor="middle">Elemento de (Q, Σ, T, q0, F)</text>
  <text x="303" y="34" class="aut-title" text-anchor="middle">AFD (Determinístico)</text>
  <text x="490" y="34" class="aut-title" text-anchor="middle">AFND (No Determinístico)</text>

  <rect x="18" y="48" width="564" height="30" fill="var(--success-bg)" />
  <text x="113" y="67" class="aut-label--highlight" text-anchor="middle">Estado inicial q0</text>
  <text x="303" y="67" class="aut-label--highlight" text-anchor="middle">1 y solo 1 (q0 ∈ Q) ✓</text>
  <text x="490" y="67" class="aut-label--highlight" text-anchor="middle">1 y solo 1 (q0 ∈ Q) ✓</text>

  <text x="113" y="98" class="aut-label" text-anchor="middle">Estados finales F</text>
  <text x="303" y="98" class="aut-sub" text-anchor="middle">F ⊆ Q (0, 1 o más)</text>
  <text x="490" y="98" class="aut-sub" text-anchor="middle">F ⊆ Q (0, 1 o más)</text>

  <text x="113" y="126" class="aut-label" text-anchor="middle">Transición T</text>
  <text x="303" y="126" class="aut-sub" text-anchor="middle">Q × Σ → Q</text>
  <text x="490" y="126" class="aut-sub" text-anchor="middle">Q × (Σ ∪ {ε}) → P(Q)</text>
</svg>`;
