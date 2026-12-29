import { IconCheck } from '@tabler/icons-react';
import { type ReactNode } from 'react';
import logo from '@/assets/logo.png';
import { STEPS } from '@/pages/onboarding/steps';

/** The table of contents on large screens, progress marks above each step. */
export function Frame({ step, children }: { step: number; children: ReactNode }) {
  const { heading, lead } = STEPS[step];
  return (
    <main className="mx-auto grid min-h-dvh w-full max-w-6xl lg:grid-cols-2">
      <aside className="hidden px-10 py-7 lg:block">
        <img src={logo} alt="PupHub" className="h-10" />
        <p className="title mt-14">
          Un nouveau <em>carnet</em>
        </p>
        <p className="lead">Quatre étapes avant de commencer le suivi.</p>
        <ol className="flex flex-col gap-4">
          {STEPS.map(({ title, detail }, index) => (
            <li key={title} aria-current={index === step ? 'step' : undefined}
              className={`entry grid-cols-[36px_1fr] ${index < step ? 'done' : index === step ? 'next' : ''}`}>
              <span className="dot">{index < step && <IconCheck aria-hidden />}</span>
              <span>
                <span className="what">{title}</span>
                <span className="detail">{detail}</span>
              </span>
            </li>
          ))}
        </ol>
      </aside>
      <section className="w-full max-w-xl px-[26px] py-7 lg:border-l-2 lg:border-dashed lg:border-rule lg:px-10">
        <div role="img" aria-label={`Étape ${step + 1} sur ${STEPS.length}`} className="mb-4 flex gap-2">
          {STEPS.map(({ title }, index) => (
            <i key={title} className={`h-1.5 w-11 -rotate-2 rounded-full ${index <= step ? 'bg-ochre' : 'bg-rule'}`} />
          ))}
        </div>
        <h1 className="title">{heading}</h1>
        <p className="lead">{lead}</p>
        {children}
      </section>
    </main>
  );
}
