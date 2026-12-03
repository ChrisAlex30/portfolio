import { PacsDiagram } from "@/components/ArchitectureDiagram";
import { CaseStudy, StatusList, type CaseStudySection } from "@/components/CaseStudy";
import { getProject } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

const project = getProject("dicom-pacs-centre");

export const metadata = pageMetadata({
  title: "DICOM/PACS Centre case study — Christopher Alexander",
  description:
    "A medical imaging workflow built on Orthanc, OHIF and Express, with verified DICOM synchronization to Cloudflare R2 and metadata publishing to Neon.",
  path: `/projects/${project.slug}`,
});

const SECTIONS: CaseStudySection[] = [
  {
    id: "overview",
    title: "Project overview",
    body: (
      <p>
        A medical imaging workflow platform that integrates Orthanc with an application
        backend and a cloud synchronization pipeline. A separate cloud application in
        the codebase displays synchronized studies.
      </p>
    ),
  },
  {
    id: "problem",
    title: "Problem and context",
    body: (
      <p>
        An imaging centre needs to receive, view and manage studies locally, and also
        get that data into cloud storage. Uploaded images must be verified, and a
        failed upload must be visible and recoverable rather than silently lost.
      </p>
    ),
  },
  {
    id: "workflow",
    title: "DICOM workflow",
    body: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>A DICOM modality sends images to Orthanc.</li>
        <li>Orthanc receives, stores and indexes them.</li>
        <li>The Centre application indexes the study and offers viewing with OHIF.</li>
        <li>Once Orthanc reports the study stable, the sync worker queues it.</li>
        <li>The worker uploads and verifies each image in Cloudflare R2.</li>
        <li>It then publishes study and instance records to Neon.</li>
        <li>The cloud application can open a completely synchronized study in its viewer.</li>
      </ol>
    ),
  },
  {
    id: "architecture",
    title: "System architecture",
    body: (
      <>
        <p>
          There are three separate concerns: the Centre-side imaging application, a
          sync worker that moves studies to the cloud, and a cloud application that
          reads what the worker published.
        </p>
        <PacsDiagram />
      </>
    ),
  },
  {
    id: "orthanc",
    title: "Orthanc integration",
    body: (
      <>
        <p>
          Orthanc is responsible for DICOM receiving and for imaging storage and
          indexing.
        </p>
        <p>
          The Express API and the sync worker each use Orthanc&apos;s REST API. Neither
          reads or modifies Orthanc&apos;s SQLite database directly.
        </p>
      </>
    ),
  },
  {
    id: "api",
    title: "Express application API",
    body: (
      <p>
        An Express API written in TypeScript keeps a study index in step with Orthanc
        and provides the application layer, including administrator actions and upload
        status. The cloud credentials are held by the sync worker, not by this API.
      </p>
    ),
  },
  {
    id: "database",
    title: "SQLite application database",
    body: (
      <p>
        The application has its own SQLite database, separate from Orthanc&apos;s. The
        Express API and the sync worker share it: it holds the study index, the upload
        queue and the audit log.
      </p>
    ),
  },
  {
    id: "viewer",
    title: "Centre-side OHIF viewer",
    body: (
      <p>
        On the Centre side, an OHIF viewer is integrated with Orthanc, so studies can
        be viewed against the local imaging infrastructure.
      </p>
    ),
  },
  {
    id: "cloud-viewer",
    title: "Cloud OHIF viewer",
    body: (
      <>
        <p>
          A separate cloud application, with a Next.js web app and a NestJS API, serves
          its own OHIF viewer using OHIF&apos;s <code>dicomjson</code> data source.
        </p>
        <ul>
          <li>The API builds a study manifest from records in Neon and image headers in R2.</li>
          <li>Images are retrieved from R2 through the cloud API.</li>
          <li>Viewing requires sign-in, and doctors see only studies assigned to them.</li>
          <li>Only studies that are complete in the cloud can be opened.</li>
        </ul>
        <p className="mt-4">
          The cloud application does not expose its own DICOMweb endpoints. Cloud
          viewing is implemented in the codebase; its production deployment is
          unverified.
        </p>
      </>
    ),
  },
  {
    id: "sync",
    title: "Cloud synchronization",
    body: (
      <>
        <p>
          The sync worker is a separate process. It reads studies directly from
          Orthanc, tracks each upload in the shared SQLite database, uploads DICOM
          objects to Cloudflare R2 and publishes records to Neon.
        </p>
        <p>Clinical history is synchronized separately from the images.</p>
      </>
    ),
  },
  {
    id: "late-images",
    title: "Late-arriving images",
    body: (
      <>
        <ol className="list-decimal space-y-2 pl-5">
          <li>A late image or series moves the study back to receiving.</li>
          <li>Its upload job returns to waiting.</li>
          <li>Once Orthanc reports the study stable again, the job is queued.</li>
          <li>The worker detects this on its next polling pass.</li>
        </ol>
        <p className="mt-4">
          The worker creates a new generation when the image list or relevant identity
          details have changed, and only new or changed images need uploading. An older
          generation cannot overwrite a newer published one.
        </p>
        <p>
          This does not apply to a job already in the failed state, which waits for an
          administrator to request a retry.
        </p>
      </>
    ),
  },
  {
    id: "integrity",
    title: "Upload and integrity verification",
    body: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>Obtain the image data from Orthanc.</li>
        <li>Check it against Orthanc&apos;s MD5.</li>
        <li>Upload it to R2 without overwriting an existing object.</li>
        <li>Read the object back in full.</li>
        <li>Verify its length and SHA-256.</li>
        <li>Publish metadata only when every image in the generation is verified.</li>
      </ol>
    ),
  },
  {
    id: "identity",
    title: "Patient Identity Safeguards",
    body: (
      <>
        <h3 className="mb-2 text-lg font-medium text-zinc-100">Conflicting StudyInstanceUID</h3>
        <p className="mb-4">
          When the same StudyInstanceUID appears in multiple Orthanc studies, uploading
          is blocked. This commonly happens when one study has conflicting Patient IDs.
          The conflicting copy must be corrected or removed in Orthanc; there is no
          administrator confirmation button for this case.
        </p>
        <h3 className="mb-2 text-lg font-medium text-zinc-100">
          Patient ID changed after publishing
        </h3>
        <p className="mb-4">
          If a study&apos;s Patient ID changes after publication, cloud publishing is
          blocked until an administrator confirms the change. The confirmation is
          recorded as an audit event.
        </p>
        <h3 className="mb-2 text-lg font-medium text-zinc-100">Limits</h3>
        <ul>
          <li>Changes to patient name, sex or birth date alone are republished automatically.</li>
          <li>Identity is not checked against an external patient record.</li>
          <li>These safeguards do not detect every possible identity inconsistency.</li>
        </ul>
      </>
    ),
  },
  {
    id: "publishing",
    title: "Transactional metadata publishing",
    body: (
      <>
        <p>
          Study records, including patient details, and instance records are written in
          one Neon database transaction. Patient details are columns on the study row,
          not separate patient records. A failed transaction rolls back the metadata
          writes.
        </p>
        <p>
          R2 and Neon do not form a distributed atomic transaction. If publishing
          fails, uploaded objects remain in R2, and their verified local state lets a
          retry proceed without uploading them again.
        </p>
        <p>
          There is no automatic cleanup of orphaned R2 objects. Replaced image objects
          may remain in R2 after they are marked superseded in the database.
        </p>
      </>
    ),
  },
  {
    id: "retries",
    title: "Retry and failure handling",
    body: (
      <>
        <p>How a study upload is retried depends on what failed:</p>
        <ul>
          <li>
            Automatic retries use exponential backoff: 30 seconds at first, doubling to
            a maximum of one hour, with approximately ±20% jitter.
          </li>
          <li>Integrity-type failures stop in the failed state after five attempts.</li>
          <li>Orthanc, R2 or Neon being unavailable is retried indefinitely.</li>
          <li>A missing study or image can be requeued immediately.</li>
        </ul>
        <p className="mt-4">
          Administrators can request a retry of a failed study upload. They cannot
          force one while a job is only waiting out its backoff period.
        </p>
      </>
    ),
  },
  {
    id: "audit",
    title: "Audit trail",
    body: (
      <>
        <p>
          Administrator retry requests and patient-change confirmations are recorded in
          the audit log with the timestamp, username and study UID. Retry requests also
          record the last error code. Automatic retries are tracked separately and are
          not audit-log entries.
        </p>
        <p>
          The Centre application also logs events such as sign-ins, study opens and
          study downloads.
        </p>
      </>
    ),
  },
  {
    id: "validation",
    title: "Testing",
    body: <p>Automated tests use synthetic DICOM data.</p>,
  },
  {
    id: "status",
    title: "Current implementation status",
    body: (
      <>
        <StatusList status="Implemented" items={project.highlights} />
        <p>
          &ldquo;Implemented&rdquo; means the capability is in the codebase. It is not a
          claim of verified production deployment, clinical use or regulatory
          certification.
        </p>
      </>
    ),
  },
];

export default function PacsCaseStudyPage() {
  return <CaseStudy project={project} sections={SECTIONS} />;
}
