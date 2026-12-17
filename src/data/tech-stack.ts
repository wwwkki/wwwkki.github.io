export interface TechItem {
  name: string;
  category: string;
  level: number; // 1-5
  description: string;
}

export interface TechCategory {
  name: string;
  description: string;
}

export const techCategories: TechCategory[] = [
  {
    name: "Frontend Development",
    description: "Building modern, high-performance user interfaces",
  },
  {
    name: "Backend Development",
    description: "Designing scalable server-side architectures and APIs",
  },
  {
    name: "Databases",
    description: "Data storage, query optimization, and data modeling",
  },
  {
    name: "DevOps & Tooling",
    description: "Automated delivery, CI/CD, and developer tooling",
  },
  {
    name: "AI & Machine Learning",
    description: "Deep learning, NLP, and model deployment",
  },
  {
    name: "Programming Languages",
    description: "Proficiency in multiple programming paradigms and language features",
  },
];

export const techStack: TechItem[] = [
  // Frontend Development
  { name: "React", category: "Frontend Development", level: 5, description: "React Hooks, Next.js, and state management" },
  { name: "Vue.js", category: "Frontend Development", level: 4, description: "Building medium-to-large applications with the Vue 3 Composition API" },
  { name: "TypeScript", category: "Frontend Development", level: 5, description: "Type-safe frontend development, generics, and advanced types" },
  { name: "Tailwind CSS", category: "Frontend Development", level: 5, description: "Rapid UI development with a utility-first CSS framework" },
  { name: "Next.js", category: "Frontend Development", level: 5, description: "Full-stack application development with SSR, SSG, and ISR" },

  // Backend Development
  { name: "Node.js", category: "Backend Development", level: 5, description: "Server-side application development with Express and NestJS" },
  { name: "Python", category: "Backend Development", level: 4, description: "FastAPI and Django REST frameworks" },
  { name: "GraphQL", category: "Backend Development", level: 3, description: "API query language and the Apollo ecosystem" },
  { name: "REST API", category: "Backend Development", level: 5, description: "RESTful architecture design and best practices" },

  // Databases
  { name: "PostgreSQL", category: "Databases", level: 4, description: "Relational database design and performance optimization" },
  { name: "MongoDB", category: "Databases", level: 4, description: "NoSQL document databases and aggregation pipelines" },
  { name: "Redis", category: "Databases", level: 3, description: "Caching strategies and message queues" },

  // DevOps
  { name: "Docker", category: "DevOps & Tooling", level: 4, description: "Containerized delivery and microservice architecture" },
  { name: "Git", category: "DevOps & Tooling", level: 5, description: "Version control and collaborative development workflows" },
  { name: "CI/CD", category: "DevOps & Tooling", level: 4, description: "Automated pipelines with GitHub Actions" },
  { name: "Linux", category: "DevOps & Tooling", level: 4, description: "Server administration and shell scripting" },

  // AI
  { name: "TensorFlow", category: "AI & Machine Learning", level: 3, description: "Deep learning model training and deployment" },
  { name: "PyTorch", category: "AI & Machine Learning", level: 4, description: "Research-oriented deep learning framework" },
  { name: "LangChain", category: "AI & Machine Learning", level: 3, description: "Framework for building LLM-powered applications" },

  // Programming Languages
  { name: "JavaScript", category: "Programming Languages", level: 5, description: "ES6+, asynchronous programming, and functional paradigms" },
  { name: "TypeScript", category: "Programming Languages", level: 5, description: "Static type checking and advanced type design" },
  { name: "Python", category: "Programming Languages", level: 4, description: "Data analysis, machine learning, and backend development" },
  { name: "Go", category: "Programming Languages", level: 2, description: "Foundations of high-performance concurrent programming" },
];
