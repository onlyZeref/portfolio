export type Project = {
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    title: "Expense Tracker",
    description:
      "Cross-platform mobile app to track daily expenses with charts and category breakdowns.",
    tags: ["Flutter", "Dart", "Hive", "Riverpod"],
    githubUrl: "https://github.com/onlyZeref/expense-tracker",
  },
  {
    title: "Weather App",
    description:
      "Real-time weather app with location detection, 7-day forecast, and animated UI.",
    tags: ["Flutter", "Dart", "REST API", "Provider"],
    githubUrl: "https://github.com/onlyZeref/weather-app",
  },
  {
    title: "Notes App",
    description:
      "Minimal note-taking app with local storage, tags, and dark/light theme support.",
    tags: ["Flutter", "Dart", "SQLite", "Bloc"],
    githubUrl: "https://github.com/onlyZeref/notes-app",
  },
];
