/** A vertical flow. Wide screens read name, number, explanation across a central line; phones keep the line on the left. */
export function Flow({ steps }: { steps: { name: string; text: string }[] }) {
  return (
      <ol className="mx-auto max-w-5xl">
        {steps.map(({ name, text }, i) => {
          const last = i === steps.length - 1;
          return (
            <li key={name} className="grid grid-cols-[4.5rem_1fr] gap-x-6 md:grid-cols-[1fr_6rem_1fr] md:gap-x-14">
              <div aria-hidden className="row-span-2 flex flex-col items-center md:order-2 md:row-span-1">
                <span className="grid size-18 shrink-0 place-items-center rounded-full bg-wine font-display text-[2rem] leading-none! text-cream md:size-24 md:text-[2.6rem]">{i + 1}</span>
                {!last && (
                  <span className="flex min-h-20 grow flex-col items-center py-3 md:min-h-28">
                    <span className="w-px grow bg-wine" />
                    <svg width="18" height="11" viewBox="0 0 18 11" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="-mt-2.5"><path d="m1 1.5 8 8 8-8" /></svg>
                  </span>
                )}
              </div>
              <h3 className="self-start pt-4 font-display! text-[clamp(1.8rem,1.4rem+1.6vw,2.9rem)] font-normal! md:order-1 md:flex md:h-24 md:items-center md:justify-end md:pt-0"><span className="sr-only">Stage {i + 1}: </span>{name}</h3>
              <p className={`mt-2 max-w-sm text-lead md:order-3 md:mt-0 md:flex md:min-h-24 md:items-center md:self-start ${last ? "" : "pb-8 md:pb-0"}`}>{text}</p>
            </li>
          );
        })}
      </ol>
  );
}
