export const WHATSAPP_LINK = "https://chat.whatsapp.com/IiOKDp3DYAu3LstqB2lIhJ"

export const getDeptName = (email: string) => {
  return {
    "1011": "ARCH",
    "1021": "CHEM",
    "1031": "CIVIL",
    "1061": "CSE",
    "1071": "EEE",
    "1081": "ECE",
    "1101": "ICE",
    "1111": "MECH",
    "1121": "MME",
    "1141": "Prod"
  }[email.slice(0, 4)] || email.split("@").shift();
}

export const TEAMS = [
  {
    id: "events",
    name: "Events",
    subtitle: "Where ideas turn into moments",
    description:
      "The Events Team brings Orientation to life. From planning to execution, they design experiences that feel seamless and engaging, collaborating across teams to ensure every event is participatory, well-paced, and memorable.",
    image: "/gram.gif",
    bgColor: "#E4575B", // muted coral
  },
  {
    id: "design",
    name: "Design",
    subtitle: "Visuals that speak first",
    description:
      "The Design Team defines how Orientation is seen. Working across posters, digital creatives, videos, and merchandise, they translate ideas into visuals that communicate clearly, consistently, and with purpose.",
    image: "/gun.gif",
    bgColor: "#5A5FD6", // softened indigo
  },
  {
    id: "glnp",
    name: "GL & P",
    subtitle: "Where audiences meet ideas",
    description:
      "This team curates some of Orientation’s most anticipated moments. From speakers to performers, they manage logistics and flow to create sessions that inspire, entertain, and remain impactful long after they end.",
    image: "/mic.gif",
    bgColor: "#3c8c7f", // desaturated teal
  },
  {
    id: "content",
    name: "Content",
    subtitle: "Where ideas find their voice",
    description:
      "The Content Team shapes how Orientation communicates. From emcee scripts to captions and copy, they focus on clarity, tone, and intent, ensuring every word fits its moment and leaves a lasting impression.",
    image: "/typewriter.gif",
    bgColor: "#E9A23B", // controlled amber
  },
];

export const TEAMS_PREF_COUNT = 2;

export const DEADLINE = new Date("2026-01-27T08:00:59+05:30"); // Indian Standard Time (IST) deadline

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
      id: "retell-story-context-shift",
      type: "text",
      text: "Take a well-known story, myth, or pop-culture universe and retell it in an entirely different context or time period. Focus on how this change reshapes the characters and themes.",
    },
    {
      id: "voiceless-perspective",
      type: "text",
      text: "Write a short piece (maximum 100 words) from the perspective of something that usually doesn’t have a voice. What does it notice that others don’t?",
    },
    {
      id: "single-line-world",
      type: "text",
      text: "Write a single sentence that hints at a much larger world or backstory without explaining it. (Maximum one line.)",
    },
    {
      id: "convincing-wrong-explanation",
      type: "text",
      text: "Explain a real, well-known thing completely incorrectly, but make it convincing. (Maximum five lines.)",
    },
    {
      id: "worst-fit-pitch",
      type: "text",
      text: "Convince us why you would be the absolute worst fit for this team.",
    },
  ],

  design: [
    {
      id: "design-domain",
      type: "mcq_multi",
      text: "Which domain are you most excited to work in?",
      options: [
        "Graphic Design",
        "Video Editing",
        "3D Design",
        "Digital Art",
        "Web Development",
        "Others",
      ],
    },
    {
      id: "design-inspiration",
      type: "text",
      text: "Where do you generally get your inspiration for design from?",
    },
    {
      id: "logo-redesign",
      type: "text",
      text: "If you could redesign any famous logo, which one would you pick and why?",
    },
    {
      id: "life-trailer-music",
      type: "text",
      text: "Which music director would you trust to score your life’s trailer?",
    },
    {
      id: "ot-design-feature",
      type: "text",
      text: "What is your favourite feature of OT design from the previous edition?",
    },
    {
      id: "portfolio-link",
      type: "text",
      text: "Share a Google Drive link to your previous design works (make sure access is enabled).",
      isOptional: true,
    },
  ],

  events: [
    {
      id: "fictional-bar-conversation",
      type: "text",
      text: "Munna Bhai, Kosaksi Pasapugazh, and Pushpa Raj find themselves seated at the same bar. Write the complete conversation that unfolds.",
    },
    {
      id: "orientation-33-words",
      type: "text",
      text: "Elaborate what Orientation ’25 means to you in exactly 33 words, without using the letter 'E' anywhere.",
    },
    {
      id: "cavemen-barn-hall",
      type: "text",
      text: "You walk into Barn Hall and discover every first-year has been replaced by cavemen. How would you engage, entertain, and keep them involved?",
    },
    {
      id: "team-experience",
      type: "text",
      text: "Share a past experience where you worked as part of a team. What is one positive habit or practice from that experience that you would bring into the OT team?",
    },
    {
      id: "flashmob-or-sings",
      type: "text",
      text: "Would you rather be a part of OT Flashmob or OT Sings? Also mention a song you’d like to choreograph or sing.",
    },
  ],

  glnp: [
    {
      id: "gl-panel-topic",
      type: "text",
      text: "If you have a scientist, a painter, and a businessman on a panel, what would be the topic of the guest lecture?",
    },
    {
      id: "alumni-panel-pitch",
      type: "text",
      text: "Name your favorite Bollywood celebrity. You have to convince them to join our Alumni Panel Guest Lecture. Explain your approach.",
    },
    {
      id: "barn-informals-proshow",
      type: "text",
      text: "You have been assigned to conduct a proshow on Barn Informals. What are your ideas, and how would you include all freshers within the limited space?",
    },
    {
      id: "gl-promotion-strategy",
      type: "text",
      text: "As a guest lecture manager, what would you do to promote your event among the freshers?",
    },
    {
      id: "hybrid-event-idea",
      type: "text",
      text: "If you had to plan one event that blends a guest lecture and a proshow, what would it look like?",
    },
  ],
};

export const FAQS = [
  {
    question: "Who can apply?",
    answer:
      "This is an exclusive opportunity for freshers. If you're interested in being part of the team that welcomes the incoming batch, do grab your chance.",
  },
  {
    question: "Why should I apply?",
    answer:
      "To be part of a close-knit team that works together to create a memorable experience for freshers. Million memories await you!",
  },
  {
    question: "Can I apply to multiple teams?",
    answer:
      "Yes. You will be asked to rank your team preferences during the application process.",
  },
  {
    question: "Do I need prior experience?",
    answer:
      "No prior experience is required. What matters most is your enthusiasm, involvement, and willingness to contribute to the team.",
  },
  {
    question: "What happens after selection?",
    answer:
      "If you get shortlisted based on your application, you will be contacted for further interviews.",
  },
];
