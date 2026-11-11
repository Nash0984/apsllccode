/** The custom APS mark; the adjacent site name supplies the accessible label. */
export function BrandMark() {
  return (
    <img
      className="site-brand__mark"
      src={`${import.meta.env.BASE_URL}favicon.svg`}
      width={44}
      height={44}
      alt=""
      aria-hidden="true"
    />
  );
}
