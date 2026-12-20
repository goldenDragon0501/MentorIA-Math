// Demo tutor replies. The real platform should call the MentorIA AI tutor API here.
// The tutor never gives the final answer: it guides with questions and hints.

export type ChatMessage = { id: number; from: "tutor" | "student"; text: string };

export const suggestions = [
  "¿Cómo resuelvo 2x + 6 = 14?",
  "No entiendo las fracciones",
  "¿Qué es el teorema de Pitágoras?",
  "Explícame qué es una derivada",
];

const rules: { match: RegExp; reply: string }[] = [
  {
    match: /2x|ecuaci|despej/i,
    reply:
      "¡Buena pregunta! En una ecuación queremos dejar la x sola. Mira 2x + 6 = 14: ¿qué operación harías en ambos lados para quitar el + 6? 🤔",
  },
  {
    match: /fracci|denominador|numerador/i,
    reply:
      "Las fracciones son partes de un todo. Imagina una pizza en 4 trozos: 1/4 es un trozo. Para sumar 1/4 + 1/2, primero necesitamos trozos del mismo tamaño. ¿En cuántos trozos partirías la pizza para que ambas fracciones encajen? 🍕",
  },
  {
    match: /pit[aá]goras|hipotenusa|cateto|tri[aá]ngulo/i,
    reply:
      "En un triángulo rectángulo, el cuadrado de la hipotenusa es igual a la suma de los cuadrados de los catetos: a² + b² = c². Si los catetos miden 3 y 4, ¿cuánto suman sus cuadrados? 📐",
  },
  {
    match: /deriv|l[ií]mite|c[aá]lculo/i,
    reply:
      "La derivada mide qué tan rápido cambia algo. Si f(x) = x², al mover un poquito la x, ¿la función crece más rápido cuando x es grande o cuando es pequeña? Piénsalo y luego vemos la regla de la potencia. 🚀",
  },
  {
    match: /funci|f\(x\)|gr[aá]fic/i,
    reply:
      "Una función es como una máquina: entra un número x y sale otro, f(x). Si f(x) = 3x − 2, ¿qué sale si metes x = 1? 🎰",
  },
  {
    match: /respuesta|resultado|dime|soluci/i,
    reply:
      "Sé que quieres la respuesta 😄, pero aprenderás más si llegas tú. Te doy una pista: ¿cuál sería el primer paso? Escríbelo y lo revisamos juntos.",
  },
  {
    match: /gracias|genial|entend/i,
    reply: "¡Me alegra mucho! 🎉 ¿Quieres practicar un ejercicio parecido para afianzarlo?",
  },
];

export function tutorReply(text: string): string {
  const rule = rules.find((r) => r.match.test(text));
  if (rule) return rule.reply;
  return "Cuéntame un poco más: ¿en qué tema estás trabajando y en qué paso te trabaste? Así te doy una pista a tu medida. 🙂";
}

export const welcome: ChatMessage = {
  id: 0,
  from: "tutor",
  text: "¡Hola! Soy MentorIA, tu tutor. No te voy a dar las respuestas, pero te guiaré paso a paso hasta que lo logres. ¿Qué quieres aprender hoy?",
};
