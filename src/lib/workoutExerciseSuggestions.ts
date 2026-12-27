import { matchesNormalizedSearch, normalizeSearchText } from "@/lib/normalizedSearch";

export interface ExerciseSuggestion {
  name: string;
  group: string;
  aliases: string[];
}

export const EXERCISE_GROUPS = ["Peito", "Costas", "Pernas", "Glúteos", "Ombros", "Bíceps", "Tríceps", "Abdômen", "Cardio"] as const;

export const COMMON_EXERCISES: ExerciseSuggestion[] = [
  { name: "Agachamento livre", group: "Pernas", aliases: ["agachamento com barra", "back squat"] },
  { name: "Agachamento frontal", group: "Pernas", aliases: ["front squat", "agachamento front squat"] },
  { name: "Agachamento goblet", group: "Pernas", aliases: ["goblet squat", "agachamento com halter"] },
  { name: "Agachamento sumô", group: "Pernas", aliases: ["sumo squat", "agachamento sumo"] },
  { name: "Supino reto", group: "Peito", aliases: ["bench press", "supino horizontal"] },
  { name: "Supino inclinado", group: "Peito", aliases: ["incline bench press", "supino inclinado com barra"] },
  { name: "Supino declinado", group: "Peito", aliases: ["decline bench press"] },
  { name: "Supino com halteres", group: "Peito", aliases: ["dumbbell bench press", "supino reto com halteres"] },
  { name: "Remada curvada", group: "Costas", aliases: ["barbell row", "remada inclinada"] },
  { name: "Remada unilateral", group: "Costas", aliases: ["one arm row", "remada serrote"] },
  { name: "Remada baixa", group: "Costas", aliases: ["seated cable row", "remada sentada"] },
  { name: "Remada cavalinho", group: "Costas", aliases: ["t-bar row", "remada t-bar"] },
  { name: "Puxada frontal", group: "Costas", aliases: ["lat pulldown", "puxada alta"] },
  { name: "Puxada neutra", group: "Costas", aliases: ["neutral grip pulldown", "puxada pegada neutra"] },
  { name: "Puxada supinada", group: "Costas", aliases: ["underhand lat pulldown", "puxada pegada supinada"] },
  { name: "Levantamento terra", group: "Pernas", aliases: ["deadlift", "terra convencional"] },
  { name: "Levantamento terra romeno", group: "Pernas", aliases: ["romanian deadlift", "stiff romeno"] },
  { name: "Levantamento terra sumô", group: "Pernas", aliases: ["sumo deadlift", "terra sumô"] },
  { name: "Leg press", group: "Pernas", aliases: ["leg press 45", "prensa de pernas"] },
  { name: "Desenvolvimento de ombros", group: "Ombros", aliases: ["shoulder press", "desenvolvimento militar"] },
  { name: "Elevação lateral", group: "Ombros", aliases: ["lateral raise", "abdução de ombros"] },
  { name: "Flexora", group: "Pernas", aliases: ["leg curl", "flexão de joelhos"] },
  { name: "Extensora", group: "Pernas", aliases: ["leg extension", "extensão de joelhos"] },
  { name: "Leg press unilateral", group: "Pernas", aliases: ["single leg press", "leg press uma perna"] },
  { name: "Crucifixo reto", group: "Peito", aliases: ["fly"] },
  { name: "Crucifixo inclinado", group: "Peito", aliases: [] },
  { name: "Crossover na polia", group: "Peito", aliases: ["cross over"] },
  { name: "Peck deck", group: "Peito", aliases: ["voador"] },
  { name: "Flexão de braço", group: "Peito", aliases: ["apoio", "push up"] },
  { name: "Paralelas", group: "Peito", aliases: ["mergulho", "dips"] },
  { name: "Barra fixa", group: "Costas", aliases: ["pull up", "chin up"] },
  { name: "Pulldown com braços estendidos", group: "Costas", aliases: ["pullover na polia"] },
  { name: "Remada máquina", group: "Costas", aliases: [] },
  { name: "Face pull", group: "Costas", aliases: [] },
  { name: "Hiperextensão lombar", group: "Costas", aliases: ["banco romano", "lombar"] },
  { name: "Encolhimento de ombros", group: "Costas", aliases: ["shrug", "trapézio"] },
  { name: "Afundo", group: "Pernas", aliases: ["avanço", "lunge"] },
  { name: "Passada", group: "Pernas", aliases: ["walking lunge"] },
  { name: "Agachamento búlgaro", group: "Pernas", aliases: ["bulgarian split squat"] },
  { name: "Agachamento no hack", group: "Pernas", aliases: ["hack squat"] },
  { name: "Agachamento no Smith", group: "Pernas", aliases: ["smith"] },
  { name: "Stiff", group: "Pernas", aliases: ["posterior de coxa"] },
  { name: "Mesa flexora", group: "Pernas", aliases: ["posterior de coxa"] },
  { name: "Cadeira adutora", group: "Pernas", aliases: ["adutor"] },
  { name: "Panturrilha em pé", group: "Pernas", aliases: ["gêmeos", "calf raise"] },
  { name: "Panturrilha sentado", group: "Pernas", aliases: ["gêmeos"] },
  { name: "Elevação pélvica", group: "Glúteos", aliases: ["hip thrust", "ponte de glúteos"] },
  { name: "Cadeira abdutora", group: "Glúteos", aliases: ["abdutor"] },
  { name: "Glúteo na polia", group: "Glúteos", aliases: ["coice", "kickback"] },
  { name: "Glúteo quatro apoios", group: "Glúteos", aliases: ["coice"] },
  { name: "Elevação frontal", group: "Ombros", aliases: ["front raise"] },
  { name: "Crucifixo inverso", group: "Ombros", aliases: ["deltoide posterior"] },
  { name: "Desenvolvimento Arnold", group: "Ombros", aliases: ["arnold press"] },
  { name: "Remada alta", group: "Ombros", aliases: ["upright row"] },
  { name: "Rosca direta", group: "Bíceps", aliases: ["curl"] },
  { name: "Rosca alternada", group: "Bíceps", aliases: ["curl com halter"] },
  { name: "Rosca martelo", group: "Bíceps", aliases: ["hammer curl"] },
  { name: "Rosca Scott", group: "Bíceps", aliases: ["banco scott"] },
  { name: "Rosca concentrada", group: "Bíceps", aliases: [] },
  { name: "Rosca na polia", group: "Bíceps", aliases: ["cable curl"] },
  { name: "Tríceps pulley", group: "Tríceps", aliases: ["tríceps na polia", "pushdown"] },
  { name: "Tríceps corda", group: "Tríceps", aliases: ["rope pushdown"] },
  { name: "Tríceps testa", group: "Tríceps", aliases: ["skull crusher"] },
  { name: "Tríceps francês", group: "Tríceps", aliases: ["overhead extension"] },
  { name: "Tríceps no banco", group: "Tríceps", aliases: ["bench dip"] },
  { name: "Abdominal supra", group: "Abdômen", aliases: ["crunch"] },
  { name: "Abdominal infra", group: "Abdômen", aliases: ["elevação de pernas"] },
  { name: "Abdominal oblíquo", group: "Abdômen", aliases: [] },
  { name: "Prancha", group: "Abdômen", aliases: ["plank", "isometria"] },
  { name: "Prancha lateral", group: "Abdômen", aliases: ["side plank"] },
  { name: "Abdominal na roda", group: "Abdômen", aliases: ["ab wheel"] },
  { name: "Esteira", group: "Cardio", aliases: ["corrida", "caminhada"] },
  { name: "Bicicleta ergométrica", group: "Cardio", aliases: ["bike", "spinning"] },
  { name: "Elíptico", group: "Cardio", aliases: ["transport"] },
  { name: "Escada", group: "Cardio", aliases: ["stair climber"] },
  { name: "Remo ergométrico", group: "Cardio", aliases: ["remo"] },
  { name: "Pular corda", group: "Cardio", aliases: ["jump rope"] },
  { name: "Burpee", group: "Cardio", aliases: [] },
  { name: "Polichinelo", group: "Cardio", aliases: ["jumping jack"] },
];

function normalizeExerciseText(value: string): string {
  return normalizeSearchText(value);
}

/**
 * Filtra sugestões de exercícios para o autocomplete do editor de treino.
 * Histórico do workspace vem primeiro; depois os exercícios comuns.
 * Acentos, pontuação e a ordem das palavras não importam; `group` limita ao grupo muscular.
 */
export function filterExerciseSuggestions(
  query: string,
  history: string[],
  limit = 8,
  group?: string,
): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  const push = (name: string): boolean => {
    const key = normalizeExerciseText(name);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    result.push(name.trim());
    return result.length >= limit;
  };

  // O histórico não tem grupo muscular, então fica de fora quando há um grupo escolhido.
  for (const name of group ? [] : history) {
    if (matchesNormalizedSearch({ name }, query) && push(name)) return result;
  }

  for (const exercise of COMMON_EXERCISES) {
    if (group && exercise.group !== group) continue;
    const record = { name: exercise.name, search_aliases: exercise.aliases, search_text: exercise.group };
    if (matchesNormalizedSearch(record, query) && push(exercise.name)) return result;
  }

  return result;
}
