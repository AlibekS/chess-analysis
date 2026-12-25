import { toSpeech } from './russian';

/** Озвучка через Web Speech API с выбором лучшего русского голоса. */

/** Чем больше, тем естественнее звучит голос. */
function voiceScore(voice: SpeechSynthesisVoice): number {
  let score = 0;
  if (/natural|neural|online/i.test(voice.name)) score += 4;
  if (/google|yandex/i.test(voice.name)) score += 3;
  if (/enhanced|premium|milena|yuri/i.test(voice.name)) score += 2;
  if (voice.default) score += 1;
  return score;
}

export function pickRussianVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  return (
    voices
      .filter((voice) => /^ru\b/i.test(voice.lang.replace('_', '-')))
      .sort((a, b) => voiceScore(b) - voiceScore(a))[0] ?? null
  );
}

export const isSpeechSupported = () => typeof speechSynthesis !== 'undefined';

export function speak(text: string): void {
  if (!isSpeechSupported()) return;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(toSpeech(text));
  utterance.lang = 'ru-RU';
  const voice = pickRussianVoice(speechSynthesis.getVoices());
  if (voice) utterance.voice = voice;
  speechSynthesis.speak(utterance);
}

export function stopSpeaking(): void {
  if (isSpeechSupported()) speechSynthesis.cancel();
}
