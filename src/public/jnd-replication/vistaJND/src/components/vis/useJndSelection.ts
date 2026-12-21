import { useEffect, useState } from 'react';
import { useNextStep } from '../../../../../../store/hooks/useNextStep';
import type { StimulusParams } from '../../../../../../store/types';

export function useJndSelection(setAnswer: StimulusParams<unknown>['setAnswer'], above: boolean) {
  const { goToNextStep, isNextDisabled } = useNextStep();
  const [pending, setPending] = useState(false);

  // Advance with the callback from the render that received the new answer.
  useEffect(() => {
    if (!pending || isNextDisabled) return;
    setPending(false);
    goToNextStep();
  }, [pending, isNextDisabled, goToNextStep]);

  return (choice: number) => {
    if (pending || isNextDisabled) return;
    setAnswer({
      status: true,
      answers: { participantSelections: above ? choice === 2 : choice === 1 },
    });
    setPending(true);
  };
}
