/** The agency wordmark. */
export const Logo = ({ className = "" }: { className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element -- vector artwork needs no image optimisation
  <img src="/images/logo.svg" alt="Angaza Creatives" width={1180} height={289} className={className} />
);
