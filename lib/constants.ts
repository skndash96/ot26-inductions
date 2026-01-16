export const TEAMS = [
  {
    id: "events",
    name: "Events",
    subtitle: "Where ideas turn into moments",
    description:
      "The Events Team brings Orientation to life. From planning to execution, they design experiences that feel seamless and engaging, collaborating across teams to ensure every event is participatory, well-paced, and memorable.",
    image: "/gram.webm",
    bgColor: "#E4575B", // muted coral
  },
  {
    id: "design",
    name: "Design",
    subtitle: "Visuals that speak first",
    description:
      "The Design Team defines how Orientation is seen. Working across posters, digital creatives, videos, and merchandise, they translate ideas into visuals that communicate clearly, consistently, and with purpose.",
    image: "/gun.webm",
    bgColor: "#5A5FD6", // softened indigo
  },
  {
    id: "glnp",
    name: "GL & P",
    subtitle: "Where audiences meet ideas",
    description:
      "This team curates some of Orientation’s most anticipated moments. From speakers to performers, they manage logistics and flow to create sessions that inspire, entertain, and remain impactful long after they end.",
    image: "/mic.webm",
    bgColor: "#3c8c7f", // desaturated teal
  },
  {
    id: "content",
    name: "Content",
    subtitle: "Where ideas find their voice",
    description:
      "The Content Team shapes how Orientation communicates. From emcee scripts to captions and copy, they focus on clarity, tone, and intent, ensuring every word fits its moment and leaves a lasting impression.",
    image: "/typewriter_000.webm",
    bgColor: "#E9A23B", // controlled amber
  },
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
  isOptional?: boolean;
  options?: string[];
}

export const TEAM_QUESTIONS: Record<string, Question[]> = {
  content: [
    {
      id: "content_q1",
      type: "text",
      text: "Why do you want to be part of the Content Team, and what kind of writing or communication work excites you most?",
    },
    {
      id: "content_q2",
      type: "text",
      text: "Share a piece of writing, script, caption, or speech you’re proud of. If unpublished, briefly explain the context.",
    },
    {
      id: "content_q3",
      type: "text",
      text: "How do you usually approach editing or refining your work after feedback?",
    },
  ],

  design: [
    {
      id: "design_q1",
      type: "text",
      text: "Link your portfolio or share samples of your design work. If you don’t have a portfolio, describe a project you’ve worked on.",
    },
    {
      id: "design_q2",
      type: "text",
      text: "What does good design mean to you beyond aesthetics?",
    },
    {
      id: "design_q3",
      type: "mcq_single",
      text: "Which area are you most interested in?",
      options: ["UI/UX", "Graphic Design", "Motion / Video", "Branding"],
    },
  ],

  events: [
    {
      id: "events_q1",
      type: "text",
      text: "Have you been involved in planning or managing events before? Describe your role and responsibilities.",
    },
    {
      id: "events_q2",
      type: "text",
      text: "What do you think makes an event feel well-executed from a participant’s perspective?",
    },
    {
      id: "events_q3",
      type: "text",
      text: "How do you usually handle last-minute problems or unexpected changes?",
    },
  ],

  guest: [
    {
      id: "guest_q1",
      type: "text",
      text: "Why are guest lectures and proshows important to Orientation, in your opinion?",
    },
    {
      id: "guest_q2",
      type: "text",
      text: "If given responsibility, how would you go about selecting a speaker or performer for Orientation?",
    },
    {
      id: "guest_q3",
      type: "text",
      text: "What do you think matters more during a live session: content, flow, or logistics? Explain your choice.",
    },
  ],
};

export const FAQS = [
  {
    question: "Who can apply?",
    answer:
      "Any student with a genuine interest in learning and contributing can apply. Prior experience helps, but it is not mandatory.",
  },
  {
    question: "Can I apply to multiple teams?",
    answer:
      "Yes. You will be asked to rank your team preferences during the application process.",
  },
  {
    question: "Is this a time commitment?",
    answer:
      "Yes. Each team expects consistent participation. Orientation is designed to be intensive so expectations are clear from the start.",
  },
  {
    question: "What happens after selection?",
    answer:
      "Selected candidates move into a probation phase, working closely with their teams before full induction.",
  },
];
