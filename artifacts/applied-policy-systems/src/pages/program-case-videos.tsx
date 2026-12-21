import { WalkthroughVideo } from '../components/tool-parts';
import { PROGRAM_CASE_VIDEOS, type ProgramCaseVideo } from '../content/tool-videos';

function Recording({ video, first = false }: { video: ProgramCaseVideo; first?: boolean }) {
  return (
    <WalkthroughVideo
      path={`program-cases/${video.id}`}
      poster={`program-cases/${video.id}.jpg`}
      title={video.title}
      seconds={video.seconds}
      width={1280}
      height={800}
      preload={first ? 'metadata' : 'none'}
      testId={`video-pc-${video.id}`}
    />
  );
}

/** The recordings of the Benefits Program Case System: the first shows, and the others open on request. */
export function ProgramCaseVideos() {
  const [first, ...rest] = PROGRAM_CASE_VIDEOS;
  return (
    <section aria-label="Benefits Program Case System video walkthroughs">
      <Recording video={first} first />
      <p>
        Recorded in a test version with practice records. The four videos follow one Pennsylvania Medicaid case: a
        caseworker opens it, the resident files income information, a caseworker reviews two sources and decides, and
        the resident sees the decision.
      </p>
      <details className="tools-tip">
        <summary>Watch the resident and the decision</summary>
        {rest.map((video) => (
          <details className="tools-video" key={video.id}>
            <summary>{video.title}</summary>
            <Recording video={video} />
          </details>
        ))}
      </details>
    </section>
  );
}
