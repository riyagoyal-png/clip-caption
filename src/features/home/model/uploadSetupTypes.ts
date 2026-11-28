export type UploadWizardStep = 'upload' | 'language' | 'extras' | 'editor';

export interface LanguageOption {
  id: string;
  label: string;
}

export type AiExtraId =
  | 'auto-sound-effects'
  | 'auto-zoom'
  | 'background-music'
  | 'auto-emojis'
  | 'auto-colour'
  | 'hook-boost';

export interface AiExtraOption {
  id: AiExtraId;
  title: string;
  description: string;
  isNew?: boolean;
}

export const UPLOAD_WIZARD_STEPS: UploadWizardStep[] = ['upload', 'language', 'extras', 'editor'];

export const SPOKEN_LANGUAGE_OPTIONS: LanguageOption[] = [
  { id: 'en-auto', label: 'English (Auto-detect)' },
  { id: 'en-US', label: 'English (United States)' },
  { id: 'en-GB', label: 'English (United Kingdom)' },
  { id: 'hi-IN', label: 'Hindi' },
  { id: 'es-ES', label: 'Spanish' },
  { id: 'fr-FR', label: 'French' },
  { id: 'de-DE', label: 'German' },
];

export const CAPTION_LANGUAGE_OPTIONS: LanguageOption[] = [
  { id: 'same', label: 'Same as spoken' },
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'Hindi' },
  { id: 'es', label: 'Spanish' },
  { id: 'fr', label: 'French' },
  { id: 'de', label: 'German' },
];

export const AI_EXTRA_OPTIONS: AiExtraOption[] = [
  {
    id: 'auto-sound-effects',
    title: 'Auto sound effects',
    description: 'AI drops a sound on the beats that need one',
  },
  {
    id: 'auto-zoom',
    title: 'Auto zoom',
    description: 'AI punches in on the moments that land',
  },
  {
    id: 'background-music',
    title: 'Background music',
    description: 'AI scores an instrumental bed to your clip',
  },
  {
    id: 'auto-emojis',
    title: 'Auto emojis',
    description: 'AI picks an emoji for the moments that land',
  },
  {
    id: 'auto-colour',
    title: 'Auto colour',
    description: 'Fixes dull, flat footage',
  },
  {
    id: 'hook-boost',
    title: 'Hook boost',
    description: 'AI writes a scroll-stopping opener and cuts the slow start',
    isNew: true,
  },
];

/**
 * Determines whether a user can navigate directly to a target step in the header.
 */
export function canNavigateToWizardStep(
  targetStep: UploadWizardStep,
  currentStep: UploadWizardStep,
  isUploadReady: boolean,
): boolean {
  const targetIndex = UPLOAD_WIZARD_STEPS.indexOf(targetStep);
  const currentIndex = UPLOAD_WIZARD_STEPS.indexOf(currentStep);

  if (targetIndex <= currentIndex) {
    return true;
  }
  if (targetStep === 'language' && isUploadReady) {
    return true;
  }
  return false;
}
