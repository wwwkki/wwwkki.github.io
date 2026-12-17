export const blogPosts: Record<string, {
  title: string;
  description: string;
  date: string;
  readTime: string;
  tags: string[];
  content: string;
}> = {
  "build-personal-website": {
    title: "Building a Personal Portfolio from Scratch — Next.js + Tailwind CSS in Practice",
    description: "A detailed account of building a personal portfolio with Next.js 14 and Tailwind CSS, covering architecture design, component development, MDX integration, and Vercel deployment.",
    date: "2024-06-15",
    readTime: "8 min read",
    tags: ["Next.js", "Tailwind CSS", "Personal Portfolio", "Frontend Development"],
    content: `## Introduction

Building a personal portfolio is one of the best ways to demonstrate technical expertise and document a learning journey. This article explains how to build a polished personal website from scratch with Next.js 14 and Tailwind CSS.

## Technology Choices

### Why Next.js?

- **App Router**: File-system-based routing that is intuitive and efficient
- **Server Components**: Server rendering by default for strong performance
- **MDX Support**: Write Markdown directly within components
- **Vercel Deployment**: One-command deployment with automated CI/CD

### Why Tailwind CSS?

- **Utility-First**: Atomic utility classes for highly efficient development
- **Responsive Design**: Built-in breakpoints for adaptable layouts
- **Custom Themes**: Flexible design-token configuration
- **JIT Engine**: Generates CSS on demand for a smaller production bundle

## Project Architecture

\`\`\`
src/
├── app/          # Next.js App Router pages
├── components/   # Reusable components
├── data/         # Data layer (type definitions and data)
├── content/      # MDX blog content
└── lib/          # Utility functions
\`\`\`

## Core Features

### 1. Responsive Navigation

Use Tailwind CSS responsive breakpoints and state management to build a navigation bar that adapts to mobile layouts.

### 2. Tech Stack Showcase

Group technologies by category and use card components to present proficiency levels and descriptions.

### 3. Timeline Component

Use CSS to create a vertical timeline highlighting important milestones in the learning journey.

### 4. Blog System

Build a file-system-based MDX blog with syntax highlighting and custom component support.

## Deployment

Once complete, deploy the project with Vercel and connect a custom domain to go live.

## Conclusion

By completing this project, you will gain:
- Core Next.js App Router concepts
- Practical Tailwind CSS techniques
- A component-driven development mindset
- An end-to-end workflow from development to deployment

I hope you find this article useful!`,
  },
  "llm-rag-practice": {
    title: "RAG in Practice: Building an LLM-Powered Knowledge Q&A System",
    description: "An in-depth exploration of retrieval-augmented generation (RAG), with practical lessons from building an enterprise knowledge Q&A system using LangChain and vector databases.",
    date: "2024-05-20",
    readTime: "15 min read",
    tags: ["LLM", "RAG", "LangChain", "Vector Databases"],
    content: `## What Is RAG?

Retrieval-augmented generation (RAG) combines information retrieval with text generation. It retrieves relevant information from an external knowledge base and provides it as context to a large language model, enabling more accurate and reliable responses.

## Core Components of RAG

### 1. Document Processing

First, split documents into appropriately sized chunks for efficient retrieval.

### 2. Vectorization

Use an embedding model to convert text chunks into vector representations and store them in a vector database.

### 3. Retrieval

When a user asks a question, convert it into a vector and search the vector database for the most relevant document chunks.

### 4. Generation

Provide the retrieved document chunks as context alongside the user question so the LLM can generate a final answer.

## Implementation Steps

### Environment Setup

The LangChain framework can significantly simplify the development workflow for a RAG system.

### Choosing a Vector Database

- **Chroma**: Lightweight and well suited to prototyping
- **Pinecone**: Fully managed and suitable for production
- **Weaviate**: Open source with a rich feature set

### Optimization Strategies

1. **Chunking Strategy**: Choose appropriate chunk sizes and overlap
2. **Retrieval Optimization**: Combine keyword and semantic retrieval
3. **Reranking**: Rerank retrieved results to improve precision
4. **Prompt Engineering**: Carefully design prompt templates

## Conclusion

RAG is a foundational architecture for enterprise LLM applications, making it an essential skill for AI application developers.`,
  },
  "typescript-advanced": {
    title: "Advanced TypeScript Types: From Fundamentals to Mastery",
    description: "A practical summary of advanced TypeScript techniques, including conditional, mapped, and template literal types, to improve type safety.",
    date: "2024-04-10",
    readTime: "12 min read",
    tags: ["TypeScript", "Type Systems", "Programming Techniques"],
    content: `## Introduction

TypeScript's type system is one of its most powerful features. Mastering advanced type techniques enables safer and more expressive code.

## Conditional Types

Conditional types let you create new types based on relationships between types:

\`\`\`typescript
type IsString<T> = T extends string ? true : false;
\`\`\`

## Mapped Types

Mapped types let you create new types from existing types:

\`\`\`typescript
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};
\`\`\`

## Template Literal Types

Template literal types were introduced in TypeScript 4.1:

\`\`\`typescript
type EventName<T extends string> = \`on\${Capitalize<T>}\`;
\`\`\`

## Practical Techniques

### The \`infer\` Keyword

Infer type variables within conditional types.

### Recursive Types

Handle nested data structures.

### Type-Safe Event Systems

Combine template literal types and mapped types to build type-safe event systems.

## Conclusion

Mastering these advanced techniques will make your TypeScript code more robust and expressive.`,
  },
};
