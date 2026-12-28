/** The agency logo. */
export const Logo = ({ className = "" }: { className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element -- vector artwork needs no image optimisation
  <img src="/images/angaza-logo.svg" alt="Angaza Creatives" width={1200} height={266} className={className} />
);
