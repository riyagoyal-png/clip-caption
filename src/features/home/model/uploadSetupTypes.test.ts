import { describe, expect, it } from 'vitest';

import { canNavigateToWizardStep } from '@/features/home/model/uploadSetupTypes';

describe('canNavigateToWizardStep', () => {
  it('blocks skipping ahead before prior steps are complete', () => {
    expect(canNavigateToWizardStep('language', 'upload', false)).toBe(false);
    expect(canNavigateToWizardStep('extras', 'upload', true)).toBe(false);
    expect(canNavigateToWizardStep('editor', 'language', true)).toBe(false);
  });

  it('allows moving to language once upload is ready and navigating backward anytime', () => {
    expect(canNavigateToWizardStep('language', 'upload', true)).toBe(true);
    expect(canNavigateToWizardStep('upload', 'extras', true)).toBe(true);
    expect(canNavigateToWizardStep('language', 'editor', true)).toBe(true);
  });
});
