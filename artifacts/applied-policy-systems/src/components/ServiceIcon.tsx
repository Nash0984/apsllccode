import type { ComponentType, SVGProps } from 'react';
import { Icon } from '@trussworks/react-uswds';
import type { ServiceIcon as IconName } from '../content/services';

type UswdsIcon = ComponentType<SVGProps<SVGSVGElement> & { size?: 3 | 4 | 5 | 6 | 7 | 8 | 9 }>;

const ICONS: Record<IconName, UswdsIcon> = {
  expert: Icon.VerifiedUser,
  requirements: Icon.FilterList,
  code: Icon.Code,
};

/** USWDS icon for a service, inside a tinted circle. Decorative. */
export function ServiceIcon({ name }: { name: IconName }) {
  const Glyph = ICONS[name];
  return (
    <span className="service-icon">
      <Glyph size={4} aria-hidden={true} focusable={false} />
    </span>
  );
}
