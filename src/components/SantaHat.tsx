// A small merlot hat, drawn in its own 126 x 71 space and placed on a mark with
// `transform`. It sits on top of the logo; the logo's own paths never change.
export default function SantaHat({ transform }: { transform: string }) {
  return (
    <g transform={transform} aria-hidden="true">
      <path
        style={{ fill: 'var(--hat)' }}
        d="M9 58C12 28 34 2 64 2c26 0 46 18 50 46-10-13-20-18-29-17 5 8 7 17 7 27Z"
      />
      <g fill="#fff" stroke="#8A8276" strokeOpacity={0.45} strokeWidth={2}>
        <circle cx="115" cy="55" r="11" />
        <rect x="0" y="50" width="101" height="21" rx="10.5" />
      </g>
    </g>
  );
}
