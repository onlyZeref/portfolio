export type Project = {
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    description:
      "Full-stack e-commerce app with cart, checkout, and admin dashboard.",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    githubUrl: "https://github.com/username/ecommerce",
    liveUrl: "https://ecommerce.example.com",
  },
  {
    title: "Real-Time Chat App",
    description:
      "WebSocket-based chat application supporting rooms and direct messages.",
    tags: ["Node.js", "Socket.io", "React", "Redis"],
    githubUrl: "https://github.com/username/chat-app",
  },
  {
    title: "CLI Task Manager",
    description:
      "Terminal-based task manager with priority queues and due date tracking.",
    tags: ["Go", "Cobra", "SQLite"],
    githubUrl: "https://github.com/username/taskman",
  },
];
