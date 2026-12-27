/** Beacons brand mark: the cluster of dots from the beacons.ai icon. */
export function BeaconsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <circle cx="9.14" cy="7.03" r="4.8" />
      <circle cx="17.64" cy="6.36" r="2.42" />
      <circle cx="17.04" cy="14.92" r="4.97" />
      <circle cx="4.2" cy="13.34" r="2.42" />
      <circle cx="8.61" cy="18.59" r="3.02" />
    </svg>
  );
}
