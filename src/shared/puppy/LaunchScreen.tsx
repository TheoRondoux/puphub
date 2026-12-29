import { IconPaw } from '@tabler/icons-react';
import logoMark from '@/assets/logo-mark.png';

/** Steps of the trail, walking up the bottom of the screen one after the other. */
const steps = [
  'left-24 top-[118px] rotate-30',
  'left-[150px] top-[92px] rotate-[48deg]',
  'left-[170px] top-10 rotate-[22deg]',
  'left-[228px] top-3.5 rotate-[44deg]',
];

/** Shown while the notebook of the puppy is being opened. */
export function LaunchScreen() {
  return (
    <main role="status" aria-label="Chargement de PupHub"
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden">
      <img src={logoMark} alt="" className="launch-symbol w-32" />
      <p className="mt-[18px] text-[46px] leading-none font-extrabold">
        Pup<span className="text-ochre">Hub</span>
      </p>
      <svg aria-hidden width="190" height="14" viewBox="0 0 190 14" fill="none" stroke="currentColor" strokeWidth="3"
        strokeLinecap="round" className="launch-underline mt-1.5 text-ochre">
        <path d="M4 9C50 3 118 2 186 7" />
      </svg>
      <p className="mt-3.5 text-[15px]">Le carnet de ton chiot</p>
      <div aria-hidden className="absolute bottom-[60px] left-1/2 h-40 w-[390px] -translate-x-1/2 text-ochre">
        {steps.map((place, index) => (
          <IconPaw key={place} size={28} stroke={1.8} className={`launch-step absolute ${place}`}
            style={{ animationDelay: `${index * 350}ms` }} />
        ))}
      </div>
    </main>
  );
}
