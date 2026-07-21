// Extends the spec's base Project type with tagline/summary/highlights so the
// projects and home pages stay data-driven (spec Notes: adding a project should
// be a data-file edit, not new JSX).
export type Project = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "contact-book",
    name: "Contact Book",
    tagline: "Serverless contact management app",
    summary: "Serverless contact manager on AWS Lambda, API Gateway and Cognito.",
    description:
      "A production-ready serverless contact management application built on AWS. Handles authentication, direct browser-to-S3 uploads, and asynchronous image cleanup without a single server to manage.",
    highlights: [
      "Secure authentication with Amazon Cognito and JWT-protected APIs",
      "Direct browser uploads via Amazon S3 pre-signed URLs",
      "Asynchronous image cleanup using EventBridge and SQS",
      "Frontend deployed on AWS Amplify with a responsive Next.js UI",
    ],
    stack: [
      "AWS Lambda",
      "Cognito",
      "S3",
      "API Gateway",
      "EventBridge",
      "SQS",
      "Next.js",
      "TypeScript",
      "MongoDB Atlas",
    ],
    liveUrl: "https://contactbook.chrisalex.online",
    githubUrl: "https://github.com/ChrisAlex30/contact-book",
    featured: true,
  },
  {
    slug: "social-media-platform",
    name: "Social Media Platform",
    tagline: "Distributed microservices architecture",
    summary: "Five-service microservices architecture with RabbitMQ and Redis.",
    description:
      "A social media platform split across five independent backend services, built to explore real microservices patterns — centralized routing, async messaging, and caching under load.",
    highlights: [
      "Centralized API Gateway with JWT authentication and request routing",
      "Asynchronous inter-service communication using RabbitMQ",
      "Redis-based rate limiting and caching",
      "All five services containerized with Docker Compose",
    ],
    stack: ["RabbitMQ", "Docker", "Redis", "Node.js", "Express", "MongoDB", "Cloudinary"],
    githubUrl: "https://github.com/ChrisAlex30/social-app",
    featured: true,
  },
];
