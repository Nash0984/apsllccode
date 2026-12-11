import { WalkthroughVideo } from '../components/tool-parts';
import { QC_OVERVIEW, QC_WALKTHROUGHS, type QcVideo } from '../content/tool-videos';

function Recording({ video, overview = false }: { video: QcVideo; overview?: boolean }) {
  return (
    <WalkthroughVideo
      path={`qc-platform/${video.id}`}
      poster={`qc-platform/${video.id}.jpg`}
      title={video.title}
      seconds={video.seconds}
      width={1440}
      height={1024}
      preload={overview ? 'metadata' : 'none'}
      testId={overview ? 'video-qc-review' : `video-${video.id}`}
    />
  );
}

export function QcPlatformVideos() {
  return (
    <section aria-label="Quality control system video walkthroughs">
      <Recording video={QC_OVERVIEW} overview />
      <p>Recorded in the quality control system with fictional cases.</p>
      <details className="tools-tip">
        <summary>Watch a focused walkthrough</summary>
        <p>
          Each video is signed in as the staff member it follows, so it shows only what that role can see.
          In the reviewer and supervisor case videos, their work is saved.
        </p>
        {QC_WALKTHROUGHS.map((video) => (
          <details className="tools-video" key={video.id}>
            <summary>{video.title}</summary>
            <Recording video={video} />
          </details>
        ))}
      </details>
      <details className="tools-tip">
        <summary>Read the overview in words</summary>
        <p>
          The quality control system connects case records and review stages with policy guidance, quality assurance,
          performance reporting, agency configuration and audit history. A reviewer documents and submits
          work; a different supervisor inspects and clears it. Policy guidance remains advisory, and a
          person makes eligibility decisions. Workspace availability depends on the staff member's assigned
          role. Other systems connect to it with their own accounts, not a staff sign-in.
        </p>
      </details>
    </section>
  );
}
