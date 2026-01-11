
export const TEAMS = [
  { id: "web", name: "Web Development", description: "Build modern web applications." },
  { id: "app", name: "App Development", description: "Create native and cross-platform mobile apps." },
  { id: "design", name: "Design", description: "UI/UX and Graphic Design." },
  { id: "game", name: "Game Development", description: "Develop immersive games." },
  { id: "ml", name: "Machine Learning", description: "AI and Data Science." },
  { id: "events", name: "Events", description: "Management and Logistics." },
];

export const TEAMS_PREF_COUNT = 2;

export const DEADLINE = new Date("2026-02-15T23:59:59+05:30"); // Indian Standard Time (IST) deadline

export const isDeadlinePassed = () => {
  return new Date() > DEADLINE;
};

export type QuestionType = "text" | "mcq_single" | "mcq_multi";

export interface Question {
  id: string;
  type: QuestionType;
  text: string;
  options?: string[];
}

export const TEAM_QUESTIONS: Record<string, Question[]> = {
  web: [
    { id: "web_q1", type: "text", text: "Why do you want to join the Web Dev team?" },
    { id: "web_q2", type: "mcq_single", text: "Which framework do you prefer?", options: ["React", "Vue", "Angular", "Svelte"] },
    { id: "web_q3", type: "mcq_multi", text: "What are your skills?", options: ["HTML/CSS", "JS/TS", "Backend", "DevOps"] },
  ],
  app: [
    { id: "app_q1", type: "text", text: "Have you built any apps before?" },
    { id: "app_q2", type: "mcq_single", text: "Preferred Tech Stack?", options: ["Flutter", "React Native", "Native Android/iOS"] },
  ],
  design: [
    { id: "design_q1", type: "text", text: "Link your portfolio." },
    { id: "design_q2", type: "mcq_single", text: "Favorite tool?", options: ["Figma", "Adobe XD", "Photoshop", "Illustrator"] },
  ],
  game: [
    { id: "game_q1", type: "text", text: "Favorite game engine?" },
  ],
  ml: [
    { id: "ml_q1", type: "text", text: "Experience with Python?" },
  ],
  events: [
    { id: "events_q1", type: "text", text: "Have you organized events before?" },
  ]
};
