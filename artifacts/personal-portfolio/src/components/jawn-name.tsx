import { useRef, useState } from 'react';
import { Info } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

/** Supplemental context, not a substitute for the visible project description. */
export function JawnName() {
  const [open, setOpen] = useState(false);
  const openAtPointerDown = useRef(false);

  return (
    <span className="jawn-name">
      JAWN
      <TooltipProvider delayDuration={250}>
        <Tooltip open={open} onOpenChange={setOpen}>
          <TooltipTrigger asChild>
            <button
              type="button"
              className="jawn-context-trigger"
              aria-label="About JAWN"
              onPointerDown={() => { openAtPointerDown.current = open; }}
              onClick={(event) => {
                // Radix normally closes tooltips on click. Allow touch users
                // to open this non-interactive explanation as well.
                event.preventDefault();
                setOpen((previous) => event.detail === 0 ? !previous : !openAtPointerDown.current);
              }}
            >
              <Info size={17} aria-hidden="true" />
            </button>
          </TooltipTrigger>
          <TooltipContent className="jawn-context-note" side="bottom" align="start" collisionPadding={16}>
            <strong>Joint Access Welfare Net</strong>
            <span>
              My integrated public-service software connects tax and benefits screening with consent and human review.
              IEE is the shared eligibility and casework core; Portal and Mobile are the browser and mobile channels
              for the same product. Screening supports applicants and workers; it is not an official eligibility decision.
            </span>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </span>
  );
}
