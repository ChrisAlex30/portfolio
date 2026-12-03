import { HisDiagram } from "@/components/ArchitectureDiagram";
import { CaseStudy, StatusList, type CaseStudySection } from "@/components/CaseStudy";
import { getProject } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

const project = getProject("hospital-information-system");

export const metadata = pageMetadata({
  title: "Hospital Information System case study — Christopher Alexander",
  description:
    "Architecture of a Hospital Information System built with Next.js, NestJS, PostgreSQL on Neon, Drizzle ORM and Cloudflare R2.",
  path: `/projects/${project.slug}`,
});

const SECTIONS: CaseStudySection[] = [
  {
    id: "overview",
    title: "Project overview",
    body: (
      <p>
        A healthcare information system for clinical and administrative workflows. It
        pairs a Next.js and React web application with a modular NestJS backend, a
        PostgreSQL data layer and object storage for patient documents.
      </p>
    ),
  },
  {
    id: "problem",
    title: "Problem and context",
    body: (
      <p>
        Hospital software has to support both clinical and administrative work over
        shared records. The engineering problem is keeping those workflows in one
        coherent system without letting the backend turn into a single tangle where
        every change affects everything else.
      </p>
    ),
  },
  {
    id: "goals",
    title: "Goals and requirements",
    body: (
      <ul>
        <li>Support clinical and administrative workflows in a web application.</li>
        <li>Keep backend features separated into modules.</li>
        <li>Make the contract between frontend and backend explicit and typed.</li>
        <li>Model structured data in a relational database.</li>
        <li>Store patient documents separately from relational data.</li>
        <li>Keep development and testing isolated from production data.</li>
        <li>Require authentication and have a repeatable way to deploy.</li>
      </ul>
    ),
  },
  {
    id: "architecture",
    title: "Architecture",
    body: (
      <>
        <p>
          Application data goes through the API to the database. Document files take a
          different path: the API authorises the upload, and the browser sends the file
          straight to object storage.
        </p>
        <HisDiagram />
      </>
    ),
  },
  {
    id: "technology",
    title: "Technology choices",
    body: (
      <ul>
        <li><strong>Next.js and React:</strong> the web application.</li>
        <li><strong>NestJS:</strong> a backend framework with a module system that suits separated feature areas.</li>
        <li><strong>TypeScript:</strong> one language and type system across the application.</li>
        <li><strong>PostgreSQL on Neon:</strong> a hosted relational database for structured data.</li>
        <li><strong>Drizzle ORM:</strong> typed schema and queries close to SQL.</li>
        <li><strong>Cloudflare R2:</strong> object storage for patient documents, uploaded using presigned URLs.</li>
      </ul>
    ),
  },
  {
    id: "backend",
    title: "Backend design",
    body: (
      <>
        <p>
          The backend is a modular NestJS application. Features are organised into
          modules so that each area of the system has a clear place in the codebase.
        </p>
        <p>
          The frontend and backend communicate through typed API contracts, so a change to the shape
          of a request or response can be caught during development.
        </p>
      </>
    ),
  },
  {
    id: "data",
    title: "Database and storage design",
    body: (
      <>
        <p>
          Structured data lives in PostgreSQL, hosted on Neon and accessed through
          Drizzle ORM.
        </p>
        <p>
          Patient documents are stored in Cloudflare R2. Files and relational records
          have different storage and access needs, so they are handled by different
          systems.
        </p>
        <p>Uploading a document works like this:</p>
        <ol className="list-decimal space-y-2 pl-5">
          <li>The browser requests a presigned upload URL from the NestJS API.</li>
          <li>The API authorises the request and generates the URL.</li>
          <li>The browser uploads the document directly to Cloudflare R2 using that URL.</li>
          <li>Application metadata is handled through the backend.</li>
        </ol>
        <p className="mt-4">
          The document&apos;s bytes never pass through NestJS, while the decision about who
          may upload stays with the backend.
        </p>
      </>
    ),
  },
  {
    id: "environments",
    title: "Development and production databases",
    body: (
      <>
        <p>Development and production use separate Neon database branches.</p>
        <ul>
          <li>Development work and testing are isolated from production data.</li>
          <li>Production retains the required master data and operational environment.</li>
        </ul>
      </>
    ),
  },
  {
    id: "security",
    title: "Security and authentication",
    body: (
      <>
        <p>
          Authentication is part of the application&apos;s infrastructure. For document
          uploads, the API authorises each request before it generates a presigned URL.
        </p>
        <p>
          This case study makes no claim of regulatory certification or compliance.
        </p>
      </>
    ),
  },
  {
    id: "challenges",
    title: "Engineering challenges",
    body: (
      <ul>
        <li>Drawing module boundaries around workflows that share patient information.</li>
        <li>Keeping API contracts and the database model consistent as workflows change.</li>
        <li>Keeping document files in object storage associated with the right records.</li>
        <li>Handling healthcare data carefully across application, database and storage.</li>
      </ul>
    ),
  },
  {
    id: "status",
    title: "Current implementation status",
    body: (
      <>
        <StatusList status="Implemented" items={project.highlights} />
        <p>
          &ldquo;Implemented&rdquo; means the capability has been built. It is not a claim
          of clinical use or production readiness.
        </p>
      </>
    ),
  },
  {
    id: "future",
    title: "Future improvements",
    body: (
      <p>
        A detailed roadmap is not published yet. New capabilities will be added to this
        page once they are built and checked.
      </p>
    ),
  },
];

export default function HisCaseStudyPage() {
  return <CaseStudy project={project} sections={SECTIONS} />;
}
