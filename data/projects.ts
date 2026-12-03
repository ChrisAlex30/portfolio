// Single source for project data: the home page, projects page, case studies
// and sitemap all read from here.
export type Project = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  /** Featured projects are the large cards; the rest are shown as supporting. */
  featured: boolean;
  /** True when a page exists at /projects/<slug>. */
  caseStudy?: boolean;
  /** Short data path shown on a featured card when there is no screenshot. */
  flow?: string[];
  /** Real, anonymised screenshot under /public, e.g. "/projects/his.png". */
  image?: { src: string; alt: string };
};

export const projects: Project[] = [
  {
    slug: "hospital-information-system",
    name: "Hospital Information System (HIS)",
    tagline: "Clinical Workflows · Healthcare Applications · Backend Engineering",
    summary:
      "Clinical and administrative workflows on a Next.js application and a modular NestJS backend.",
    description:
      "A healthcare information system designed to support clinical and administrative workflows through a modern web application and modular backend architecture.",
    highlights: [
      "Healthcare application and clinical workflow development",
      "Modular NestJS backend",
      "Typed API contracts",
      "PostgreSQL data layer using Neon and Drizzle ORM",
      "Patient document storage using Cloudflare R2",
      "Direct browser-to-R2 document uploads using presigned URLs",
      "Separate development and production Neon database branches",
      "Authentication, data modelling and deployment infrastructure",
    ],
    stack: ["Next.js", "React", "TypeScript", "NestJS", "PostgreSQL", "Neon", "Drizzle ORM", "Cloudflare R2"],
    featured: true,
    caseStudy: true,
    flow: ["Next.js", "NestJS API", "PostgreSQL + R2"],
  },
  {
    slug: "dicom-pacs-centre",
    name: "DICOM/PACS Centre & Cloud Synchronization",
    tagline: "Medical Imaging · DICOM Workflows · Cloud Infrastructure",
    summary:
      "Orthanc-based imaging workflow with an application backend and a verified cloud synchronization pipeline.",
    description:
      "A medical imaging workflow platform integrating Orthanc with an application backend and a cloud synchronization pipeline.",
    highlights: [
      "Orthanc integration for DICOM image receiving and management",
      "Express and TypeScript application API",
      "SQLite application database shared by the API and the sync worker",
      "OHIF viewer integrated with Orthanc on the Centre side",
      "Separate cloud OHIF viewer reading images from R2 through the cloud API (in the codebase; production deployment unverified)",
      "DICOM instance synchronization to Cloudflare R2",
      "Read-back SHA-256 integrity verification",
      "Transactional publishing of study records, including patient details, and instance records to Neon",
      "Re-synchronization when images arrive after a study was processed",
      "Exponential backoff retries, with administrator retry for failed study uploads",
      "Upload blocking for conflicting studies and confirmation of Patient ID changes after publishing",
      "Audit log entries for administrator retry requests and patient-change confirmations",
      "Clinical history synchronization, separate from image uploads",
      "Administrative workflows and upload status visibility",
    ],
    stack: ["DICOM", "Orthanc", "OHIF", "Express", "TypeScript", "SQLite", "Cloudflare R2", "Neon", "Docker"],
    featured: true,
    caseStudy: true,
    flow: ["Orthanc", "Sync worker", "R2 + Neon", "Cloud viewer"],
  },
  {
    slug: "contact-book",
    name: "Contact Book",
    tagline: "AWS Serverless contact management app",
    summary: "Serverless contact manager on AWS Lambda, API Gateway and Cognito.",
    description:
      "A serverless contact management application built on AWS. Handles authentication, direct browser-to-S3 uploads, and asynchronous image cleanup without a server to manage.",
    highlights: [
      "Secure authentication with Amazon Cognito and JWT-protected APIs",
      "Direct browser uploads via Amazon S3 pre-signed URLs",
      "Asynchronous image cleanup using EventBridge and SQS",
      "Frontend deployed on AWS Amplify with a responsive Next.js UI",
    ],
    stack: ["AWS Lambda", "Cognito", "S3", "API Gateway", "EventBridge", "SQS", "Next.js", "TypeScript", "MongoDB Atlas"],
    liveUrl: "https://contactbook.chrisalex.online",
    githubUrl: "https://github.com/ChrisAlex30/contact-book",
    featured: false,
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
    featured: false,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const supportingProjects = projects.filter((project) => !project.featured);

export function getProject(slug: string): Project {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
}
