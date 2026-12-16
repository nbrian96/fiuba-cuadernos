import type { CompiledMcqItem, McqOptionKey } from "@/data/gdsiExamPrep";
import { compileMcqRichText } from "@/utils/mcqCompiler";

interface RawExerciseMcq {
  id: string;
  number: number;
  prompt: string;
  options: Array<{ key: McqOptionKey; text: string }>;
  correctKey: McqOptionKey;
  justification: string;
}

const RAW_GDSI_EXERCISES: Record<string, RawExerciseMcq> = {
  "gdsi-ej-01": {
    id: "gdsi-ej-01-q1",
    number: 1,
    prompt:
      "En el marco de **Artful Making**, ¿qué relación describe correctamente *\"release\"* y *\"play\"*? *(10%)*",
    options: [
      {
        key: "A",
        text: "*\"Release\"* es la puesta en producción del software y *\"play\"* es la fase de pruebas exploratorias previa al lanzamiento.",
      },
      {
        key: "B",
        text: "*\"Release\"* es soltar el control para permitir la autonomía y la exploración, y *\"play\"* es el espacio seguro para experimentar y la obra que producimos.",
      },
      {
        key: "C",
        text: "*\"Release\"* significa liberar al equipo de cualquier fecha límite y *\"play\"* consiste en aplicar dinámicas lúdicas en la retrospectiva.",
      },
      {
        key: "D",
        text: "*\"Release\"* implica congelar el alcance antes de iterar y *\"play\"* se refiere a ejecutar fielmente el guion preestablecido sin desvíos.",
      },
    ],
    correctKey: "B",
    justification:
      "*Control by Release* suelta el control prescriptivo detallado dentro de condiciones de borde claras (incluyendo el *deadline*) para habilitar la autonomía; *play* reúne el espacio seguro de ensayo/experimentación y la obra funcional entregada al usuario.",
  },
  "gdsi-ej-02": {
    id: "gdsi-ej-02-q1",
    number: 2,
    prompt:
      "En **Example Mapping**, ¿cuál es la diferencia principal entre una *\"regla\"* y un *\"ejemplo\"*? *(10%)*",
    options: [
      {
        key: "A",
        text: "La regla es un caso de prueba automatizado en Gherkin y el ejemplo es un requisito no funcional de arquitectura.",
      },
      {
        key: "B",
        text: "La regla expresa un comportamiento esperado del sistema; el ejemplo es una instancia concreta que la ilustra o valida.",
      },
      {
        key: "C",
        text: "La regla describe una duda abierta sin responder y el ejemplo describe la solución técnica elegida por los desarrolladores.",
      },
      {
        key: "D",
        text: "No existe diferencia práctica: las reglas las escribe el Product Owner antes del Sprint y los ejemplos se redactan después de desplegar a producción.",
      },
    ],
    correctKey: "B",
    justification:
      "En *Example Mapping* (fase *Discovery* de BDD), las **reglas** (tarjetas azules) expresan criterios generales de negocio esperados, mientras que los **ejemplos** (tarjetas verdes) son instancias concretas verificables que ilustran cada regla antes de programar.",
  },
  "gdsi-ej-03": {
    id: "gdsi-ej-03-q1",
    number: 3,
    prompt:
      "En el contexto de **gestión adaptativa de riesgos**, ¿cuál de las siguientes afirmaciones es la más adecuada? *(10%)*",
    options: [
      {
        key: "A",
        text: "Los riesgos se identifican únicamente durante la fase inicial del proyecto y se congelan en un registro que permanece invariable hasta el cierre.",
      },
      {
        key: "B",
        text: "En entornos ágiles no es necesario gestionar riesgos de forma explícita porque trabajar en Sprints cortos los elimina automáticamente.",
      },
      {
        key: "C",
        text: "La identificación y mitigación de riesgos es continua: se revisan en planificación, dailies y retrospectivas, y se mitigan tempranamente.",
      },
      {
        key: "D",
        text: "Los riesgos técnicos deben postergarse siempre para los últimos Sprints con el fin de mostrar pantallas terminadas al cliente cuanto antes.",
      },
    ],
    correctKey: "C",
    justification:
      "La gestión adaptativa de riesgos combina una matriz viva ($E = P \\times I$) con inspección y adaptación continuas en las cadencias ágiles, atacando tempranamente los riesgos de mayor exposición.",
  },
  "gdsi-ej-11": {
    id: "gdsi-ej-11-q1",
    number: 1,
    prompt:
      "Para explorar la funcionalidad *\"nos falta uno\"*, el equipo de ClubPlay publicó una *landing page* con un botón destacado que decía **\"Encontrá los jugadores que te faltan\"**. Al hacer clic, aparecía un cartel de **\"Próximamente\"**. Durante una semana ingresaron **400 visitantes** a la página y **70 hicieron clic** en el botón (**17,5%**).\n\nSeleccioná la interpretación más adecuada de este resultado:",
    options: [
      {
        key: "A",
        text: "Queda demostrado que los jugadores van a coordinar y asistir a partidos con desconocidos a través de la app, por lo que conviene priorizar esta funcionalidad por encima de la reserva de canchas.",
      },
      {
        key: "B",
        text: "Existe una señal inicial de curiosidad o interés por la propuesta, pero el experimento no alcanza para demostrar que los usuarios efectivamente coordinarían y asistirían a jugar partidos con desconocidos ni que completarían el flujo real.",
      },
      {
        key: "C",
        text: "Como menos del 50% de los visitantes hizo clic, la hipótesis queda completamente refutada y la funcionalidad debe descartarse de forma definitiva del *backlog*.",
      },
      {
        key: "D",
        text: "El resultado no aporta información útil porque mostrar \"Próximamente\" invalida el experimento como método empírico de descubrimiento de producto.",
      },
    ],
    correctKey: "B",
    justification:
      "El experimento aplicado es un **Fake Door** (*Smoke Test*): mide una acción de costo prácticamente nulo (un clic). Un 17,5% es una **señal inicial de curiosidad o interés**, pero **no demuestra** compromiso real para coordinar horarios, pagar y asistir a jugar con desconocidos.",
  },
  "gdsi-ej-12": {
    id: "gdsi-ej-12-q1",
    number: 2,
    prompt:
      "El Product Backlog contiene la siguiente historia demasiado grande para un solo Sprint: *\"Como jugador quiero reservar una cancha y pagar la seña.\"*\n\nSeleccioná la propuesta que aplica correctamente el **slicing vertical**:",
    options: [
      {
        key: "A",
        text: "Historia 1: Diseñar el modelo de datos y crear las tablas de reservas y pagos; Historia 2: Programar los servicios de backend y la integración con la pasarela de pagos; Historia 3: Desarrollar las pantallas de frontend para reservar y pagar.",
      },
      {
        key: "B",
        text: "Historia 1: Construir el módulo de reseñas, calificaciones de clubes y programa de puntos; Historia 2: Implementar la reserva de cancha junto con el pago de seña y la cancelación todo en el siguiente Sprint.",
      },
      {
        key: "C",
        text: "Historia 1: Reservar un horario libre confirmando el turno y pagando la seña directamente en el club (como funciona hoy); Historia 2: Pagar la seña online desde la app al momento de reservar; Historia 3: Cancelar la reserva desde la app y recuperar la seña según la política del club.",
      },
      {
        key: "D",
        text: "Historia 1: Construir una pantalla de reserva con botón \"Pagar seña\" que guarda una confirmación simulada en memoria sin impactar en la grilla real del club; Historia 2: Conectar la pantalla a la disponibilidad real y a los pagos en el Sprint siguiente.",
      },
    ],
    correctKey: "C",
    justification:
      "La opción **C** aplica **slicing vertical** porque cada historia atraviesa todas las capas técnicas necesarias y entrega un **incremento real y utilizable** al finalizar el Sprint, difiriendo el pago online y la cancelación a iteraciones posteriores.",
  },
  "gdsi-ej-34": {
    id: "gdsi-ej-34-q1",
    number: 1,
    prompt:
      "En la **Kata de Mejora (Toyota Kata)**, ¿qué es la **condición objetivo**?",
    options: [
      {
        key: "A",
        text: "La visión de largo plazo del equipo, que se mantiene fija y le da dirección a todo el trabajo de mejora.",
      },
      {
        key: "B",
        text: "El plan de acciones, con responsables y fechas, que el equipo acuerda seguir para llegar a la meta.",
      },
      {
        key: "C",
        text: "El estado en el que queremos que funcione el proceso en una fecha cercana, al que nos acercamos con experimentos.",
      },
      {
        key: "D",
        text: "La medición de cómo funciona hoy el proceso, que el equipo toma como línea de base para comparar.",
      },
    ],
    correctKey: "C",
    justification:
      "En la *Kata de Mejora* (*Improvement Kata*), la **condición objetivo** (*Target Condition*) define el estado operativo deseado del proceso en una fecha cercana, al cual nos acercamos mediante experimentos rápidos (ciclos PDCA) sobre el obstáculo actual —no es un plan de tareas con fechas ni la visión de largo plazo (*Challenge*).",
  },
  "gdsi-ej-38": {
    id: "gdsi-ej-38-q1",
    number: 1,
    prompt:
      "Para probar la idea sin programar nada, el equipo organizó un sábado a la mañana una feria de trueque en el patio de uno de los jardines: cada familia podía llevar una bolsa con ropa que ya no usaba y llevarse a cambio lo que necesitara, sin plata de por medio. Asistieron **40 familias**. De esas 40, **33 se fueron con al menos una prenda útil** para su hijo o hija, y en una encuesta a la salida, **28 dijeron que volverían** a una feria así.\n\n¿Cuál es la conclusión más defendible?",
    options: [
      {
        key: "A",
        text: "Quedó validado que las familias van a usar la app para intercambiar ropa, así que se puede construir la funcionalidad completa tal como está pensada.",
      },
      {
        key: "B",
        text: "Hay evidencia de que, entre esas familias, hay interés real en darse y conseguir ropa usada y de que encuentran prendas útiles cara a cara; no dice si ese mismo resultado se sostiene cuando la búsqueda, la reserva y la coordinación de la entrega las tiene que hacer una app en vez de una feria con todo junto en un patio.",
      },
      {
        key: "C",
        text: "Como 7 de 40 familias no se llevaron nada útil, la demanda de ropa usada es baja y conviene descartar la idea.",
      },
      {
        key: "D",
        text: "El resultado demuestra que el sistema de calificación mutua funciona, porque las familias quedaron conformes con el trueque.",
      },
    ],
    correctKey: "B",
    justification:
      "La feria presencial valida la **propuesta de valor básica** (hay oferta, demanda e interés en intercambiar ropa útil), pero **no valida el canal digital ni la fricción operativa de la app**: buscar por fotos/talla, reservar y coordinar entregas 1-a-1 tiene mucha más fricción que elegir cara a cara en un patio.",
  },
  "gdsi-ej-39": {
    id: "gdsi-ej-39-q1",
    number: 2,
    prompt:
      "La historia *\"Como familia que busca ropa quiero reservar un lote de una talla específica para que me lo guarden mientras coordino el retiro\"* no entra en una entrega, así que el equipo la va a dividir en historias más chicas que se terminan una después de otra. Hay cuatro propuestas de división.\n\n¿Con cuál de ellas, **al terminar cada historia**, queda algo que se le puede poner en las manos a un usuario?",
    options: [
      {
        key: "A",
        text: "Primero la pantalla de búsqueda por talla; después la pantalla de reserva; por último el bloqueo del lote en la base de datos.",
      },
      {
        key: "B",
        text: "Primero la versión completa para la familia que busca ropa; después la versión completa para la familia que dona.",
      },
      {
        key: "C",
        text: "Primero reservar avisando por mensaje a la familia que publicó el lote, que confirma a mano si todavía lo tiene disponible; después agregar un tiempo límite para que esa familia responda; por último el bloqueo automático para que nadie más pueda reservar el mismo lote mientras se coordina la entrega.",
      },
      {
        key: "D",
        text: "Primero las tablas de lotes y reservas; después las pantallas de reserva; por último las validaciones de disponibilidad.",
      },
    ],
    correctKey: "C",
    justification:
      "La opción **C** aplica **Slicing Vertical** cumpliendo **INVEST** (*Valuable*): cada historia atraviesa interfaz, lógica y persistencia para entregar un flujo utilizable desde el primer incremento (aviso con confirmación manual → vencimiento temporal → bloqueo automático), mientras que A, B y D dejan piezas desconectadas o por capas técnicas sin valor utilizable.",
  },
};

const COMPILED_GDSI_EXERCISES: Record<string, CompiledMcqItem[]> = Object.fromEntries(
  Object.entries(RAW_GDSI_EXERCISES).map(([exerciseId, q]) => [
    exerciseId,
    [
      {
        id: q.id,
        number: q.number,
        promptHtml: compileMcqRichText(q.prompt),
        options: q.options.map((opt) => ({
          key: opt.key,
          html: compileMcqRichText(opt.text),
        })),
        correctKey: q.correctKey,
        justificationHtml: compileMcqRichText(q.justification),
      },
    ],
  ]),
);

export function getCompiledGdsiExerciseMcq(exerciseId: string): CompiledMcqItem[] {
  const found = COMPILED_GDSI_EXERCISES[exerciseId];
  if (!found) {
    throw new Error(`Ejercicio MCQ de GDSI no encontrado: '${exerciseId}'`);
  }
  return found;
}
