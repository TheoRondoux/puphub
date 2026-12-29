/** Strokes of the pencil: a wave, a cross, a ring and a tick. */
const shapes = [
  <path d="M0 6C4 0 8 12 14 4" />,
  <path d="M2 2l9 9M11 2l-9 9" />,
  <circle cx="5" cy="5" r="3.5" />,
  <path d="M1 10C5 8 8 4 9 0" />,
];

/** Scattered evenly rather than at random, so that the screen looks the same every time. */
export function Confetti() {
  return (
    <svg className="confetti" viewBox="0 0 1280 900" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {Array.from({ length: 70 }, (_, index) => (
        <g key={index} transform={`translate(${(41 + index * 137) % 1270} ${(57 + index * 211) % 880}) rotate(${((index * 43) % 90) - 45})`}>
          {shapes[index % shapes.length]}
        </g>
      ))}
    </svg>
  );
}
