import type { ComponentType } from 'react';
import { Icon, type IconProps } from '@trussworks/react-uswds';
import type { ServiceIcon as IconName } from '../content/services';

type UswdsIcon = ComponentType<IconProps>;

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
