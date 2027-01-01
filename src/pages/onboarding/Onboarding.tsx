import { useState } from 'react';
import type { Puppy } from '@/api/puppy/types';
import { Button } from '@/shared/components/ui/Button';
import { PuppyContext } from '@/shared/puppy/puppyContext';
import { Join } from '@/pages/onboarding/components/Join';
import { Welcome } from '@/pages/onboarding/components/Welcome';
import { Frame } from '@/pages/onboarding/components/Frame';
import { Schedule } from '@/pages/onboarding/components/Schedule';
import { Learning } from '@/pages/onboarding/components/Learning';
import { Arrival } from '@/pages/onboarding/components/Arrival';
import { FirstStep } from '@/pages/onboarding/components/FirstStep';
import { Notifications } from '@/pages/onboarding/components/Notifications';
import { STEPS } from '@/pages/onboarding/steps';

interface OnboardingProps {
  /** Absent until the first step is saved. */
  puppy?: Puppy;
  onStart: () => void;
  onDone: () => void;
}

/** A welcome page, then four steps to open the notebook of a new puppy, or a code to join one. Both end on notifications. */
export function Onboarding({ puppy, onStart, onDone }: OnboardingProps) {
  const [step, setStep] = useState<number | null>(null);
  const [isJoining, setIsJoining] = useState(false);
  const [isAskingNotifications, setIsAskingNotifications] = useState(false);

  if (isAskingNotifications) return <Notifications onDone={onDone} />;

  if (step === null) {
    if (isJoining) {
      return (
        <Join
          onBack={() => {
            setIsJoining(false);
            onDone();
          }}
          onDone={() => setIsAskingNotifications(true)}
        />
      );
    }
    return (
      <Welcome
        onJoin={() => {
          // The success screen shows after the puppy is there, as the steps of a new notebook do.
          onStart();
          setIsJoining(true);
        }}
        onStart={() => {
          onStart();
          setStep(0);
        }}
      />
    );
  }

  const isLast = step === STEPS.length - 1;
  return (
    <Frame step={step}>
      {step === 0 || !puppy ? (
        <FirstStep puppy={puppy} onSaved={() => setStep(1)} />
      ) : (
        <PuppyContext value={puppy}>
          {step === 1 && <Schedule />}
          {step === 2 && <Learning />}
          {step === 3 && <Arrival />}
          <div className="mt-8 flex flex-col gap-3">
            <Button onClick={() => (isLast ? setIsAskingNotifications(true) : setStep(step + 1))}>Continuer</Button>
            <Button variant="outline" onClick={() => setStep(step - 1)}>Retour</Button>
          </div>
        </PuppyContext>
      )}
    </Frame>
  );
}
