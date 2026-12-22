// Plain-text facts about the Meo AI app, shared by /llms.txt and
// /llms-full.txt so both say the same thing as /app and the store listings.
import { MEO_APP_URL, APP_STORE_URL, PLAY_STORE_URL } from '@/lib/siteLinks';

export const BAS_DEFINITION =
  'The Biological Age Score is a composite wellness score. It is calculated from fasting glucose, triglycerides, HDL cholesterol and waist, together with your height, weight, age and sex. It is not a diagnosis.';

export function appFactLines(base: string): string[] {
  return [
    '## Meo AI app',
    '',
    `Meo AI is Meterbolic's metabolic health app for iPhone, Android and the web: ${base}/app`,
    '',
    `- ${BAS_DEFINITION}`,
    '- Blood values can be typed in or imported from a photo or PDF of a lab report, in mmol/L or mg/dL.',
    '- Free: daily tracking and targets, health data sync (Apple Health, Health Connect) and manual entry.',
    '- Meo Pro (optional subscription): unlimited AI conversations, full Biological Age and KRAFT curve analysis, personalised recommendations and full history. Prices are shown in the app.',
    `- Get it: [App Store](${APP_STORE_URL}), [Google Play](${PLAY_STORE_URL}), [web app](${MEO_APP_URL}).`,
    '- Meo is for general wellness and education. It does not diagnose, treat or prevent any condition.',
    '',
  ];
}
