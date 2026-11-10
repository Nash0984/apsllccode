/**
 * The Applied Policy Systems mark: three rule lines resolving into a check,
 * for "rules, checked". Decorative, so it is hidden from screen readers.
 */
export function BrandMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="8" fill="#00687d" />
      <rect x="8" y="10" width="16" height="3" rx="1.5" fill="#fff" />
      <rect x="8" y="18" width="12" height="3" rx="1.5" fill="#fff" />
      <rect x="8" y="26" width="8" height="3" rx="1.5" fill="#fff" />
      <path d="M21 26.5l4 4 8-9" fill="none" stroke="#ffbe2e" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
