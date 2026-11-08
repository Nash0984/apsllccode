import { Icon } from '@trussworks/react-uswds';
import type { ServiceIcon as IconName } from '../content/services';

/** USWDS icon for a service, inside a tinted circle. Decorative. */
export function ServiceIcon({ name }: { name: IconName }) {
  const props = { size: 4 as const, 'aria-hidden': true, focusable: false };
  const icon =
    name === 'expert' ? <Icon.VerifiedUser {...props} /> : name === 'requirements' ? <Icon.FilterList {...props} /> : <Icon.Code {...props} />;
  return <span className="service-icon">{icon}</span>;
}
