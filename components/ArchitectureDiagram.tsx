import { ArrowDown, ArrowUpDown } from "lucide-react";

// Server-rendered HTML diagrams: no client JavaScript, and boxes reflow on
// narrow screens instead of shrinking the text.

function Box({ title, detail }: { title: string; detail?: string }) {
  return (
    <div className="rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-center">
      <p className="text-base font-medium text-zinc-100">{title}</p>
      {detail && <p className="mt-1 text-sm text-zinc-400">{detail}</p>}
    </div>
  );
}

function Connector({ label, both = false }: { label: string; both?: boolean }) {
  const Icon = both ? ArrowUpDown : ArrowDown;
  return (
    <p className="py-2 text-center text-sm text-balance text-zinc-400">
      <Icon size={16} aria-hidden="true" className="mr-2 inline align-text-bottom text-amber-400" />
      {label}
    </p>
  );
}

function Zone({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-zinc-800 p-3 sm:p-4">
      <p className="mb-3 text-sm uppercase tracking-wide text-zinc-400">{label}</p>
      {children}
    </div>
  );
}

function Figure({ caption, children }: { caption: string; children: React.ReactNode }) {
  return (
    <figure className="my-6">
      <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3 sm:p-5">{children}</div>
      <figcaption className="mt-3 text-sm leading-relaxed text-zinc-400">{caption}</figcaption>
    </figure>
  );
}

export function HisDiagram() {
  return (
    <Figure caption="HIS architecture. Application data: the browser calls the NestJS API, which reads and writes PostgreSQL on Neon through Drizzle ORM. Document upload: the browser asks the API for a presigned URL, the API authorises the request and generates it, and the browser then uploads the file directly to Cloudflare R2. The file does not pass through the API; application metadata is handled by the backend.">
      <div className="grid gap-4 md:grid-cols-2">
        <Zone label="Application data">
          <Box title="Browser · Next.js application" detail="React, TypeScript" />
          <Connector label="Typed API contracts" both />
          <Box title="NestJS API" detail="Modular backend, handles application metadata" />
          <Connector label="Drizzle ORM" both />
          <Box title="PostgreSQL · Neon" detail="Application data" />
        </Zone>
        <Zone label="Document upload">
          <Box title="Browser" detail="Has a document to upload" />
          <Connector label="1. Request a presigned upload URL" />
          <Box title="NestJS API" detail="2. Authorises the request and generates the URL" />
          <Connector label="Presigned URL returned" />
          <Box title="Browser" detail="Holds the file and the URL" />
          <Connector label="3. Upload the file directly, bypassing the API" />
          <Box title="Cloudflare R2" detail="Patient document storage" />
        </Zone>
      </div>
    </Figure>
  );
}

export function PacsDiagram() {
  return (
    <Figure caption="DICOM/PACS architecture. On the Centre side, a modality sends images to Orthanc, which the Centre OHIF viewer is integrated with. The Express API and the cloud sync worker are separate processes: each reads Orthanc through its REST API, and they share the application SQLite database. The worker uploads DICOM objects to Cloudflare R2 and publishes study and instance records, including patient details, to Neon. A separate cloud application reads both and serves its own OHIF viewer; its production deployment is unverified. Clinical history synchronization is not shown.">
      <Zone label="Centre side">
        <Box title="DICOM modality" detail="Imaging source" />
        <Connector label="DICOM" />
        <div className="grid gap-3 md:grid-cols-2">
          <Box title="Orthanc" detail="DICOM receiving, image storage and index" />
          <Box title="Centre OHIF viewer" detail="Integrated with Orthanc" />
        </div>
        <div className="my-3 grid gap-3 md:grid-cols-2">
          <div className="rounded-lg border border-zinc-800 px-3 pb-1">
            <Connector label="Reads Orthanc through its REST API" />
            <Box title="Express API process" detail="Centre application" />
            <Connector label="Reads and writes the shared SQLite database" both />
          </div>
          <div className="rounded-lg border border-zinc-800 px-3 pb-1">
            <Connector label="Reads Orthanc through its REST API" />
            <Box title="Cloud sync worker process" detail="Separate process, not fed by the Express API" />
            <Connector label="Reads and writes the shared SQLite database" both />
          </div>
        </div>
        <Box title="Application SQLite database" detail="Shared by both processes, separate from Orthanc's" />
      </Zone>
      <Connector label="Sync worker uploads and publishes" />
      <Zone label="Cloud storage">
        <div className="grid gap-3 md:grid-cols-2">
          <Box title="Cloudflare R2" detail="DICOM objects, read back and verified" />
          <Box title="Neon (PostgreSQL)" detail="Study and instance records, including patient details" />
        </div>
      </Zone>
      <Connector label="Read by a separate system" />
      <Zone label="Cloud application · deployment unverified">
        <Box title="Cloud API" detail="Builds the study manifest and streams images from R2" />
        <Connector label="OHIF dicomjson data source" />
        <Box title="Cloud OHIF viewer" detail="Signed-in users" />
      </Zone>
    </Figure>
  );
}
