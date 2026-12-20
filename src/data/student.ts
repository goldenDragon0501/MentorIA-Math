// Demo data for the student view. Replace with real API data when the backend is connected.

export type Topic = {
  id: string;
  name: string;
  description: string;
  progress: number;
  symbol: string;
};

export type Activity = { text: string; when: string };

export type Achievement = {
  id: string;
  name: string;
  description: string;
  emoji: string;
  unlocked: boolean;
};

export const student = {
  name: "Alex",
  fullName: "Alex Ramírez",
  level: "Secundaria · 3.º año",
  streakDays: 7,
  xp: 1240,
  dailyGoalMinutes: 10,
  minutesToday: 6,
  lessonsCompleted: 12,
  exercisesCompleted: 24,
  overallProgress: 85,
};

export const topics: Topic[] = [
  { id: "algebra", name: "Álgebra", description: "Ecuaciones y expresiones", progress: 80, symbol: "x²" },
  { id: "geometria", name: "Geometría", description: "Figuras y teoremas", progress: 70, symbol: "△" },
  { id: "funciones", name: "Funciones", description: "Funciones y gráficas", progress: 60, symbol: "f(x)" },
  { id: "calculo", name: "Cálculo", description: "Límites y derivadas", progress: 35, symbol: "∫" },
];

export const recentActivity: Activity[] = [
  { text: "Completaste ejercicios de Álgebra", when: "Hace 1 h" },
  { text: "Mejoraste tu rendimiento en Geometría (+15 %)", when: "Hace 2 h" },
  { text: "Completaste un desafío de matemáticas", when: "Hace 1 día" },
];

export const recommendation = {
  title: "Ecuaciones cuadráticas",
  description: "Practica y domina las ecuaciones de segundo grado.",
  minutes: 15,
};

export const achievements: Achievement[] = [
  { id: "first-steps", name: "Primeros pasos", description: "Completaste tu primer ejercicio", emoji: "⭐", unlocked: true },
  { id: "solver", name: "Resolvedor", description: "10 ejercicios seguidos sin pistas", emoji: "π", unlocked: true },
  { id: "explorer", name: "Explorador", description: "Practicaste 4 temas distintos", emoji: "🏅", unlocked: true },
  { id: "streak-7", name: "Racha de 7 días", description: "Aprendiste 7 días seguidos", emoji: "🔥", unlocked: true },
  { id: "diagnostic", name: "Primer diagnóstico", description: "Terminaste tu diagnóstico inicial", emoji: "🧭", unlocked: true },
  { id: "streak-30", name: "Racha de 30 días", description: "Aprende 30 días seguidos", emoji: "🏆", unlocked: false },
  { id: "master", name: "Maestro del álgebra", description: "Llega al 100 % en Álgebra", emoji: "👑", unlocked: false },
  { id: "night-owl", name: "Búho nocturno", description: "Practica después de las 8 p. m.", emoji: "🦉", unlocked: false },
];
