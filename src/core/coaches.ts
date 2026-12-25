import davidPortrait from '../../assets/coaches/david.png?inline';
import { readSetting, writeSetting } from './gm';
import type { CoachProfile } from './types';
import type { StoredCoach } from './storage';

export const TONES: Record<CoachProfile['tone'], { labelRu: string; hintRu: string }> = {
  friendly: { labelRu: 'Дружелюбный', hintRu: 'Понятно и с поддержкой' },
  strict: { labelRu: 'Строгий гроссмейстер', hintRu: 'Сухо и по сути' },
  tactical: { labelRu: 'Тактик-агрессор', hintRu: 'Атака и жертвы на первом месте' },
};

const DAVID: StoredCoach = {
  id: 'david',
  nameRu: 'Дэвид',
  avatarDataUrl: davidPortrait,
  url: '',
};

export interface CoachChoice {
  id: string;
  tone: CoachProfile['tone'];
}

export function loadChoice(): CoachChoice {
  const saved = readSetting<Partial<CoachChoice>>('coach', {});
  return {
    id: typeof saved.id === 'string' ? saved.id : DAVID.id,
    tone: saved.tone && saved.tone in TONES ? saved.tone : 'friendly',
  };
}

export const saveChoice = (choice: CoachChoice) => writeSetting('coach', choice);

/** Дэвид есть всегда; свежий портрет с Chess.com заменяет встроенный. */
export function coachList(harvested: StoredCoach[], tone: CoachProfile['tone']): CoachProfile[] {
  const david = harvested.find((coach) => coach.id === DAVID.id);
  const others = harvested.filter((coach) => coach.id !== DAVID.id);
  others.sort((a, b) => a.nameRu.localeCompare(b.nameRu, 'ru'));
  return [
    { ...(david ?? DAVID), source: david ? ('chesscom_harvested' as const) : ('bundled' as const) },
    ...others.map((coach) => ({ ...coach, source: 'chesscom_harvested' as const })),
  ].map(({ id, nameRu, avatarDataUrl, source }) => ({ id, nameRu, avatarDataUrl, source, tone }));
}
