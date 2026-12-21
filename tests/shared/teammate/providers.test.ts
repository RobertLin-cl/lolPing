import { describe, expect, it } from 'vitest';
import { needsKey, PROVIDER_IDS, PROVIDERS, visionGuess } from '../../../src/shared/teammate/providers';

describe('providers', () => {
  it('ships only the approved presets and leaves the custom address blank', () => {
    expect(PROVIDER_IDS).toEqual(['anthropic', 'openai', 'gemini', 'custom']);
    expect(PROVIDERS).toMatchObject([
      { id: 'anthropic', protocol: 'anthropic', baseUrl: 'https://api.anthropic.com' },
      { id: 'openai', protocol: 'openai', baseUrl: 'https://api.openai.com/v1' },
      { id: 'gemini', protocol: 'openai', baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai' },
      { id: 'custom', protocol: 'openai', baseUrl: '' },
    ]);
  });

  it('does not call deepseek-chat text-only', () => {
    // DeepSeek's API models see images, and the same names carry over between versions.
    for (const m of ['deepseek-chat', 'deepseek-reasoner', 'deepseek-coder', 'deepseek-r1', 'deepseek-v3']) {
      expect(visionGuess(m), m).toBeNull();
    }
  });

  it('guesses vision for known model names', () => {
    for (const m of [
      'gpt-4o', 'gpt-4o-mini', 'gpt-4.1', 'gpt-5', 'gpt-5-mini', 'claude-3-5-sonnet-20241022', 'claude-sonnet-4-5',
      'claude-opus-4-1', 'gemini-2.5-flash', 'openai/gpt-4o', 'anthropic/claude-3.7-sonnet',
      'o1', 'o3', 'o4-mini', 'gpt-4-1106-vision-preview',
    ]) {
      expect(visionGuess(m), m).toBe(true);
    }
    for (const m of [
      'gpt-3.5-turbo', 'o3-mini', 'o1-mini', 'o1-preview', 'claude-2.1',
    ]) {
      expect(visionGuess(m), m).toBe(false);
    }
    // Unsure is null, never a wrong no.
    for (const m of [
      'my-local-model', 'deepseek-chat', 'qwen-vl-max', 'codestral-latest', 'mistral-small-latest',
    ]) {
      expect(visionGuess(m), m).toBeNull();
    }
    expect(visionGuess('')).toBeNull();
  });
});

describe('needsKey', () => {
  it('lets local servers go without a key', () => {
    for (const url of ['http://localhost:8080/v1', 'http://127.0.0.1:8080', 'http://[::1]:8080/v1']) {
      expect(needsKey({ provider: 'custom', baseUrl: url }), url).toBe(false);
    }
    for (const url of ['https://api.example.com/v1', 'http://localhost.example.com', 'http://192.168.1.5:1234/v1', '']) {
      expect(needsKey({ provider: 'custom', baseUrl: url }), url).toBe(true);
    }
    expect(needsKey({ provider: 'openai', baseUrl: 'http://localhost:8080/v1' })).toBe(true);
  });
});
