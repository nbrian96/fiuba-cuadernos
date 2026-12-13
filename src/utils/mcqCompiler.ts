import { escapeHtml, renderInlineMathTextToHtml } from "@/utils/katexStatic";

/**
 * Compila texto enriquecido de preguntas/opciones/justificaciones Multiple Choice a HTML:
 * - Compila fórmulas `$...$` con KaTeX (sin corromper su HTML interno).
 * - Escapa caracteres HTML fuera de fórmulas (`<`, `>`, `&`, etc.).
 * - Convierte `` `código` ``, `**negrita**`, `*cursiva*` y saltos de línea.
 */
export function compileMcqRichText(text: string): string {
  const trimmed = text.trim();
  const segments = trimmed.split(/(\$(?:\\.|[^$\n])+?\$)/g);

  return segments
    .map((segment) => {
      if (segment.startsWith("$") && segment.endsWith("$") && segment.length >= 2) {
        return renderInlineMathTextToHtml(segment);
      }

      return escapeHtml(segment)
        .replace(/`([^`\n]+?)`/g, "<code>$1</code>")
        .replace(/\*\*((?:(?!\*\*(?!\*))[^\n])+?)\*\*(?!\*)/g, "<strong>$1</strong>")
        .replace(/\*([^*\n]+?)\*/g, "<em>$1</em>")
        .replace(/\n\n+/g, "<br /><br />")
        .replace(/\n/g, "<br />");
    })
    .join("");
}
