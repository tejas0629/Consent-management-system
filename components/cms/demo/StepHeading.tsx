/** Each step's heading; the wizard moves focus here when the step changes. */
export function StepHeading({ children, sub }: { children: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <div className="mb-5">
      <h2 data-step-heading tabIndex={-1} className="text-2xl focus:outline-none sm:text-3xl">
        {children}
      </h2>
      {sub && <p className="mt-1 text-sm text-brand-body sm:text-base">{sub}</p>}
    </div>
  );
}
