import { useEffect, useState } from "react";
import type { CompiledMcqItem, McqOptionKey } from "@/data/gdsiExamPrep";
import {
  EXAM_PREP_SYNC_EVENT,
  getExamMcqKey,
  readStoredMap,
  writeStoredMap,
  type McqStateMap,
} from "@/utils/examPrepStorage";

export interface InteractiveMcqDeckProps {
  courseId: string;
  storageScope?: string;
  unitId: string;
  questions: CompiledMcqItem[];
  compact?: boolean;
}

export function InteractiveMcqDeck({
  courseId,
  storageScope,
  unitId,
  questions,
  compact = false,
}: InteractiveMcqDeckProps) {
  const [answers, setAnswers] = useState<McqStateMap>({});
  const [onlyPendingOrWrong, setOnlyPendingOrWrong] = useState(false);
  const [revealAll, setRevealAll] = useState(false);

  useEffect(() => {
    const sync = () => {
      setAnswers(
        readStoredMap<McqStateMap>(getExamMcqKey(courseId, storageScope)),
      );
    };
    sync();
    const onSync = (ev: Event) => {
      const custom = ev as CustomEvent<{ courseId?: string; storageScope?: string }>;
      if (
        (!custom.detail?.courseId || custom.detail.courseId === courseId) &&
        (custom.detail?.storageScope ?? undefined) === (storageScope ?? undefined)
      ) {
        sync();
      }
    };
    window.addEventListener(EXAM_PREP_SYNC_EVENT, onSync);
    return () => window.removeEventListener(EXAM_PREP_SYNC_EVENT, onSync);
  }, [courseId, storageScope]);

  const handleSelectOption = (questionId: string, optionKey: McqOptionKey) => {
    const key = getExamMcqKey(courseId, storageScope);
    const current = readStoredMap<McqStateMap>(key);
    const updated: McqStateMap = { ...current, [questionId]: optionKey };
    setAnswers(updated);
    writeStoredMap(courseId, key, updated, storageScope);
  };

  const handleResetUnit = () => {
    const key = getExamMcqKey(courseId, storageScope);
    const current = readStoredMap<McqStateMap>(key);
    const updated: McqStateMap = { ...current };
    for (const q of questions) {
      delete updated[q.id];
    }
    setAnswers(updated);
    writeStoredMap(courseId, key, updated, storageScope);
  };

  const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;
  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correctKey,
  ).length;

  const visibleQuestions = onlyPendingOrWrong
    ? questions.filter((q) => answers[q.id] !== q.correctKey)
    : questions;

  return (
    <div className="mcq-deck" data-testid={`mcq-deck-${unitId}`}>
      {!compact ? (
        <div className="deck-toolbar">
          <div className="deck-summary">
            <strong>
              Aciertos: {correctCount} / {questions.length}
            </strong>
            <span className="meta-pill">
              Respondidas: {answeredCount} / {questions.length}
            </span>
          </div>

          <div className="deck-toolbar-actions">
            <button
              type="button"
              className="filter-chip"
              aria-pressed={revealAll}
              onClick={() => setRevealAll((prev) => !prev)}
              data-testid={`mcq-reveal-all-${unitId}`}
            >
              {revealAll ? "Ocultar respuestas" : "Mostrar respuestas"}
            </button>
            <button
              type="button"
              className="filter-chip"
              aria-pressed={onlyPendingOrWrong}
              onClick={() => setOnlyPendingOrWrong((prev) => !prev)}
            >
              Solo falladas o sin responder
            </button>
            <button
              type="button"
              className="btn"
              disabled={answeredCount === 0}
              onClick={handleResetUnit}
            >
              Reiniciar unidad
            </button>
          </div>
        </div>
      ) : null}

      {visibleQuestions.length === 0 ? (
        <p className="deck-empty">
          ¡Excelente! Todas las preguntas de esta unidad están respondidas correctamente.
        </p>
      ) : (
        <div className="mcq-list">
          {visibleQuestions.map((q) => {
            const selected = answers[q.id];
            const isAnswered = Boolean(selected);
            const isCorrect = selected === q.correctKey;
            const showSolution = isAnswered || revealAll;

            return (
              <article key={q.id} className="mcq-card" data-testid={`mcq-card-${q.id}`}>
                <div className="mcq-card-header">
                  <span className="recall-code">Pregunta {q.number}</span>
                  <div className="deck-toolbar-actions">
                    {isAnswered ? (
                      isCorrect ? (
                        <span className="recall-badge recall-badge--mastered">
                          ✓ Correcta ({q.correctKey})
                        </span>
                      ) : (
                        <span className="recall-badge recall-badge--wrong">
                          ✕ Incorrecta · Correcta: {q.correctKey}
                        </span>
                      )
                    ) : revealAll ? (
                      <span className="recall-badge recall-badge--mastered">
                        ✓ Respuesta: {q.correctKey}
                      </span>
                    ) : (
                      <span className="recall-badge">Elegí una opción</span>
                    )}
                    {compact && isAnswered ? (
                      <button
                        type="button"
                        className="btn"
                        onClick={handleResetUnit}
                      >
                        Reiniciar
                      </button>
                    ) : null}
                  </div>
                </div>

                <p
                  className="mcq-prompt"
                  dangerouslySetInnerHTML={{ __html: q.promptHtml }}
                />

                {q.promptDiagramHtml ? (
                  <figure className="mcq-diagram mcq-diagram--prompt">
                    <div
                      className="mcq-diagram-canvas"
                      dangerouslySetInnerHTML={{ __html: q.promptDiagramHtml }}
                    />
                    {q.promptDiagramCaption ? (
                      <figcaption
                        dangerouslySetInnerHTML={{ __html: q.promptDiagramCaption }}
                      />
                    ) : null}
                  </figure>
                ) : null}

                <div className="mcq-options" role="group" aria-label={`Opciones pregunta ${q.number}`}>
                  {q.options.map((opt) => {
                    const isSelected = selected === opt.key;
                    const showAsCorrect = showSolution && opt.key === q.correctKey;
                    const showAsWrong = isAnswered && isSelected && !isCorrect;

                    const optClass = [
                      "mcq-option",
                      showAsCorrect ? "mcq-option--correct" : "",
                      showAsWrong ? "mcq-option--wrong" : "",
                    ]
                      .filter(Boolean)
                      .join(" ");

                    return (
                      <button
                        key={opt.key}
                        type="button"
                        className={optClass}
                        aria-pressed={isSelected}
                        data-testid={`mcq-opt-${q.id}-${opt.key}`}
                        onClick={() => handleSelectOption(q.id, opt.key)}
                      >
                        <span className="mcq-option-key">{opt.key}</span>
                        <span
                          className="mcq-option-text"
                          dangerouslySetInnerHTML={{ __html: opt.html }}
                        />
                      </button>
                    );
                  })}
                </div>

                {showSolution ? (
                  <div
                    className={`mcq-feedback ${
                      isAnswered
                        ? isCorrect
                          ? "mcq-feedback--correct"
                          : "mcq-feedback--wrong"
                        : "mcq-feedback--info"
                    }`}
                    data-testid={`mcq-feedback-${q.id}`}
                  >
                    <p className="mcq-feedback-title">
                      {isAnswered
                        ? isCorrect
                          ? `✓ Respuesta correcta (${q.correctKey})`
                          : `✕ Elegiste ${selected} — La respuesta correcta es ${q.correctKey}`
                        : `✓ Respuesta correcta (${q.correctKey})`}
                    </p>
                    <div
                      className="mcq-feedback-body"
                      dangerouslySetInnerHTML={{ __html: q.justificationHtml }}
                    />
                    {q.solutionDiagramHtml ? (
                      <figure className="mcq-diagram mcq-diagram--solution">
                        <div
                          className="mcq-diagram-canvas"
                          dangerouslySetInnerHTML={{ __html: q.solutionDiagramHtml }}
                        />
                        {q.solutionDiagramCaption ? (
                          <figcaption
                            dangerouslySetInnerHTML={{ __html: q.solutionDiagramCaption }}
                          />
                        ) : null}
                      </figure>
                    ) : null}
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default InteractiveMcqDeck;
