/** Slow drifting colour orbs behind the page. Pure CSS, no JavaScript. */
export default function AmbientBackground() {
  return (
    <div className="ambient-bg" aria-hidden="true">
      <span className="ambient-orb ambient-orb-1" />
      <span className="ambient-orb ambient-orb-2" />
      <span className="ambient-orb ambient-orb-3" />
      <span className="ambient-grid" />
    </div>
  );
}
