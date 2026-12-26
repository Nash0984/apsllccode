import { WalkthroughVideo } from '../components/tool-parts';
import { QC_FIRST, QC_WALKTHROUGHS, type QcVideo } from '../content/tool-videos';

function Recording({ video, first = false }: { video: QcVideo; first?: boolean }) {
  return (
    <WalkthroughVideo
      path={`qc-platform/${video.id}`}
      poster={`qc-platform/${video.id}.jpg`}
      title={video.title}
      seconds={video.seconds}
      width={1920}
      height={1366}
      narrated
      preload={first ? 'metadata' : 'none'}
      testId={first ? 'video-qc-review' : `video-${video.id}`}
    />
  );
}

export function QcPlatformVideos() {
  return (
    <section aria-label="Benefits Quality Control System video walkthroughs">
      <Recording video={QC_FIRST} first />
      <p>Recorded in the Benefits Quality Control System with fictional cases.</p>
      <details className="tools-tip">
        <summary>Watch a focused walkthrough</summary>
        <p>
          Each video is signed in as the staff member whose work it shows.
        </p>
        {QC_WALKTHROUGHS.map((video) => (
          <details className="tools-video" key={video.id}>
            <summary>{video.title}</summary>
            <Recording video={video} />
          </details>
        ))}
      </details>
      <details className="tools-tip">
        <summary>What the system does</summary>
        <p>
          The Benefits Quality Control System keeps case records and review steps with the policy text. It also has
          quality checks, reports, agency settings and a record of changes. A reviewer does the review and sends it
          on. A different supervisor checks and clears it. Policy guidance is advice only, and people make
          eligibility decisions. What each staff member can open depends on their role. Other systems connect with
          their own accounts, not a staff sign-in.
        </p>
      </details>
    </section>
  );
}
