/** The custom APS mark; the adjacent site name supplies the accessible label. */
export function BrandMark() {
  return (
    <img
      className="site-brand__mark"
      src={`${import.meta.env.BASE_URL}favicon.svg`}
      width={40}
      height={40}
      alt=""
      aria-hidden="true"
    />
  );
}
