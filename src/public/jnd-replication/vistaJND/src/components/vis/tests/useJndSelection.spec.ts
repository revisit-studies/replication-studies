import { act, renderHook } from '@testing-library/react';
import {
  beforeEach, describe, expect, test, vi,
} from 'vitest';
import { useNextStep } from '../../../../../../../store/hooks/useNextStep';
import type { StimulusParams } from '../../../../../../../store/types';
import { useJndSelection } from '../useJndSelection';

vi.mock('../../../../../../../store/hooks/useNextStep', () => ({ useNextStep: vi.fn() }));

describe('useJndSelection', () => {
  let selection: unknown;
  let disabled: boolean;
  const advance = vi.fn();
  const setAnswer: StimulusParams<unknown>['setAnswer'] = ({ answers }) => {
    selection = answers.participantSelections;
  };

  beforeEach(() => {
    disabled = false;
    selection = undefined;
    advance.mockClear();
    vi.mocked(useNextStep).mockImplementation(() => {
      // The real navigation callback captures validation at render time.
      const current = selection;
      return {
        isNextDisabled: disabled,
        goToNextStep: async () => { advance(current); },
        getNextStepTiming: () => ({ eligible: true, retryAfterMs: undefined }),
        visitStartedAt: 0,
      };
    });
  });

  test.each([
    { above: true, choice: 1, expected: false },
    { above: true, choice: 2, expected: true },
    { above: false, choice: 1, expected: true },
    { above: false, choice: 2, expected: false },
  ])('submits choice $choice once when above is $above', ({ above, choice, expected }) => {
    const { result, rerender } = renderHook(() => useJndSelection(setAnswer, above));
    expect(advance).not.toHaveBeenCalled();
    act(() => result.current(choice));
    rerender();
    expect(advance).toHaveBeenCalledExactlyOnceWith(expected);
  });

  test('ignores a choice while navigation is disabled', () => {
    disabled = true;
    const { result, rerender } = renderHook(() => useJndSelection(setAnswer, true));
    act(() => result.current(1));
    rerender();
    expect(selection).toBeUndefined();
    expect(advance).not.toHaveBeenCalled();
  });
});
