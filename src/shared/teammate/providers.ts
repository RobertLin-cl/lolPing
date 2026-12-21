export const PROVIDER_IDS = ['anthropic', 'openai', 'gemini', 'custom'] as const;
export type ProviderId = (typeof PROVIDER_IDS)[number];

export interface ProviderPreset {
  id: ProviderId;
  /** Brand name, the same in every language. */
  name: string;
  protocol: 'openai' | 'anthropic';
  /** Editable in the profile; Custom starts empty. */
  baseUrl: string;
}

export const PROVIDERS: readonly ProviderPreset[] = [
  { id: 'anthropic', name: 'Anthropic', protocol: 'anthropic', baseUrl: 'https://api.anthropic.com' },
  { id: 'openai', name: 'OpenAI', protocol: 'openai', baseUrl: 'https://api.openai.com/v1' },
  {
    id: 'gemini', name: 'Google Gemini', protocol: 'openai',
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai',
  },
  { id: 'custom', name: 'Custom', protocol: 'openai', baseUrl: '' },
];

const LOCAL_HOSTS: readonly string[] = ['localhost', '127.0.0.1', '[::1]'];

/** A custom profile pointed at this computer does not need a key. */
export function needsKey(p: { provider: ProviderId; baseUrl: string }): boolean {
  if (p.provider !== 'custom') return true;
  try {
    return !LOCAL_HOSTS.includes(new URL(p.baseUrl).hostname);
  } catch {
    return true;
  }
}

// First match wins, so the vision variants come before the text-only names they contain. A "no" is only for models
// known to refuse images; anything unsure stays unknown (null), because a wrong no silently drops the screenshot.
const VISION_PATTERNS: readonly (readonly [RegExp, boolean])[] = [
  [/gpt-4o|gpt-4\.1|gpt-4\.5|gpt-4-turbo|gpt-4.*vision|gpt-5/, true],
  [/(^|\/)o(1-mini|1-preview|3-mini)/, false],
  [/(^|\/)o(1|3|4)(-|$)/, true],
  [/claude-(3|[4-9]|(opus|sonnet|haiku)-[4-9])/, true],
  [/gemini/, true],
  [/gpt-3\.5|gpt-4(-\d{4}|-32k)?$|claude-(2|instant)/, false],
];

/** Whether a model can see images, from its name; null when the name is unknown (treated as yes until refused). */
export function visionGuess(model: string): boolean | null {
  const name = model.trim().toLowerCase();
  if (name === '') return null;
  for (const [pattern, vision] of VISION_PATTERNS) if (pattern.test(name)) return vision;
  return null;
}
