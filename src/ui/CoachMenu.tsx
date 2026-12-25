import { TONES, type CoachChoice } from '../core/coaches';
import type { CoachProfile } from '../core/types';

interface CoachMenuProps {
  coaches: CoachProfile[];
  choice: CoachChoice;
  onChange: (choice: CoachChoice) => void;
}

/** Выбор портрета и стиля речи. */
export function CoachMenu({ coaches, choice, onChange }: CoachMenuProps) {
  return (
    <section class="card coach-menu" aria-label="Выбор тренера">
      <div class="portraits" role="group" aria-label="Тренер">
        {coaches.map((coach) => (
          <button
            key={coach.id}
            type="button"
            aria-pressed={coach.id === choice.id}
            onClick={() => onChange({ ...choice, id: coach.id })}
          >
            <img src={coach.avatarDataUrl} alt="" />
            {coach.nameRu}
          </button>
        ))}
      </div>
      {coaches.length === 1 && (
        <p class="muted small">
          Остальные портреты появятся сами, когда вы откроете на Chess.com выбор тренера.
        </p>
      )}
      <fieldset>
        <legend>Стиль речи</legend>
        {Object.entries(TONES).map(([tone, { labelRu, hintRu }]) => (
          <label key={tone}>
            <input
              type="radio"
              name="cpc-tone"
              checked={tone === choice.tone}
              onChange={() => onChange({ ...choice, tone: tone as CoachChoice['tone'] })}
            />
            <span>
              {labelRu} <small class="muted">{hintRu}</small>
            </span>
          </label>
        ))}
      </fieldset>
    </section>
  );
}
