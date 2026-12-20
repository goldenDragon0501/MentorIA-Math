// Demo exercises. Each exercise is split into steps; the student answers each step.
// `answers` are normalized strings accepted as correct (spaces removed, "," → ".").

export type Step = {
  prompt: string;
  answers: string[];
  hint: string;
  explanation: string;
};

export type Exercise = {
  id: string;
  topicId: string;
  title: string;
  statement: string;
  visual?: "fraction-line";
  steps: Step[];
};

export const exercises: Exercise[] = [
  {
    id: "fracciones-1",
    topicId: "fracciones",
    title: "Fracciones con distinto denominador",
    statement: "1/4 + 1/2",
    visual: "fraction-line",
    steps: [
      {
        prompt: "Paso 1: ¿cuál es un denominador común de 4 y 2?",
        answers: ["4"],
        hint: "Busca un número que sea múltiplo de 4 y de 2. ¿Cuál es el menor?",
        explanation: "4 es múltiplo de 4 (4 × 1) y de 2 (2 × 2), así que es el menor denominador común.",
      },
      {
        prompt: "Paso 2: escribe 1/2 con denominador 4 y suma. ¿Cuánto es 1/4 + 2/4?",
        answers: ["3/4", "0.75"],
        hint: "1/2 es lo mismo que 2/4. Cuando los denominadores son iguales, solo sumas los numeradores.",
        explanation: "1/4 + 2/4 = 3/4. ¡Sumaste los numeradores y mantuviste el denominador!",
      },
    ],
  },
  {
    id: "algebra-1",
    topicId: "algebra",
    title: "Ecuaciones lineales",
    statement: "2x + 6 = 14",
    steps: [
      {
        prompt: "Paso 1: resta 6 en ambos lados. ¿Cuánto vale 2x?",
        answers: ["8", "2x=8"],
        hint: "¿Qué pasa si restas 6 en ambos lados? 14 − 6 = …",
        explanation: "2x + 6 − 6 = 14 − 6, entonces 2x = 8.",
      },
      {
        prompt: "Paso 2: divide entre 2. ¿Cuánto vale x?",
        answers: ["4", "x=4"],
        hint: "Si 2 veces x es 8, ¿cuánto es una sola x?",
        explanation: "x = 8 ÷ 2 = 4. Compruébalo: 2·4 + 6 = 14 ✓",
      },
    ],
  },
  {
    id: "geometria-1",
    topicId: "geometria",
    title: "Teorema de Pitágoras",
    statement: "Catetos: a = 3, b = 4. ¿Cuánto mide la hipotenusa c?",
    steps: [
      {
        prompt: "Paso 1: calcula a² + b².",
        answers: ["25"],
        hint: "3² = 9 y 4² = 16. Ahora súmalos.",
        explanation: "9 + 16 = 25, así que c² = 25.",
      },
      {
        prompt: "Paso 2: si c² = 25, ¿cuánto vale c?",
        answers: ["5"],
        hint: "¿Qué número multiplicado por sí mismo da 25?",
        explanation: "c = √25 = 5. ¡Es el famoso triángulo 3-4-5!",
      },
    ],
  },
  {
    id: "funciones-1",
    topicId: "funciones",
    title: "Evaluar una función",
    statement: "f(x) = 3x − 2. Calcula f(4).",
    steps: [
      {
        prompt: "Paso 1: reemplaza x por 4. ¿Cuánto es 3 · 4?",
        answers: ["12"],
        hint: "Multiplica 3 por 4.",
        explanation: "3 · 4 = 12.",
      },
      {
        prompt: "Paso 2: ahora resta 2. ¿Cuánto es f(4)?",
        answers: ["10"],
        hint: "12 − 2 = …",
        explanation: "f(4) = 12 − 2 = 10.",
      },
    ],
  },
  {
    id: "calculo-1",
    topicId: "calculo",
    title: "Derivada de una potencia",
    statement: "Deriva f(x) = x³ y evalúa en x = 2.",
    steps: [
      {
        prompt: "Paso 1: con la regla de la potencia, f'(x) = n·xⁿ⁻¹. ¿Cuál es el coeficiente de f'(x) = ?·x²",
        answers: ["3"],
        hint: "El exponente baja a multiplicar. ¿Cuál es el exponente de x³?",
        explanation: "f'(x) = 3x².",
      },
      {
        prompt: "Paso 2: calcula f'(2) = 3 · 2².",
        answers: ["12"],
        hint: "Primero 2² = 4, luego multiplica por 3.",
        explanation: "f'(2) = 3 · 4 = 12.",
      },
    ],
  },
];

export function normalize(s: string) {
  return s.replace(/\s+/g, "").replace(/,/g, ".").replace(/−/g, "-").toLowerCase();
}

export function isCorrect(step: Step, input: string) {
  const v = normalize(input);
  return v.length > 0 && step.answers.some((a) => normalize(a) === v);
}

export function exerciseForTopic(topicId: string | null) {
  return exercises.find((e) => e.topicId === topicId) ?? exercises[0];
}
