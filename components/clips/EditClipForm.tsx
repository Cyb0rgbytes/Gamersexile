"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { updateClip } from "@/lib/clips/actions";
import { DESCRIPTION_MAX, TITLE_MAX, TITLE_MIN, type ClipErrorCode } from "@/lib/clips/constants";
import { useLocalePath } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/config";

/* Owner edits title, game and description. The server re-validates every
 * field and checks ownership (lib/clips/actions.updateClip). */

type Labels = {
  titleLabel: string;
  titleHint: string;
  gameLabel: string;
  descriptionLabel: string;
  descriptionHint: string;
  descriptionPlaceholder: string;
  save: string;
  saving: string;
  cancel: string;
};

interface Props {
  clipId: string;
  initial: { title: string; game: string; description: string };
  games: { key: string; name: string }[];
  labels: Labels;
  errors: Record<ClipErrorCode, string>;
}

const field =
  "clip-notch-sm w-full border border-field-line bg-void px-3 py-2.5 text-bone placeholder:text-bone-faint focus:border-crimson";
const labelCls = "font-display text-xs tracking-[0.14em] text-bone-faint uppercase";

export function EditClipForm({ clipId, initial, games, labels, errors }: Props) {
  const router = useRouter();
  const toLocale = useLocalePath();
  const [description, setDescription] = useState(initial.description);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const back = toLocale(`/clips/${clipId}`);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setError(null);
    start(async () => {
      const res = await updateClip(clipId, {
        title: String(data.get("title") ?? ""),
        game: String(data.get("game") ?? ""),
        description,
      });
      if (!res.ok) return setError(errors[res.error]);
      router.push(back);
      router.refresh();
    });
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6" aria-busy={pending}>
      <label className="grid gap-2">
        <span className={labelCls}>{labels.titleLabel}</span>
        <input
          name="title"
          required
          minLength={TITLE_MIN}
          maxLength={TITLE_MAX}
          defaultValue={initial.title}
          disabled={pending}
          className={field}
          aria-describedby="edit-title-hint"
        />
        <span id="edit-title-hint" className="text-xs text-bone-faint">
          {fill(labels.titleHint, { min: TITLE_MIN, max: TITLE_MAX })}
        </span>
      </label>

      <label className="grid gap-2">
        <span className={labelCls}>{labels.gameLabel}</span>
        <select name="game" required defaultValue={initial.game} disabled={pending} className={field}>
          {games.map((g) => (
            <option key={g.key} value={g.key}>
              {g.name}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-2">
        <span className={labelCls}>{labels.descriptionLabel}</span>
        <textarea
          name="description"
          rows={5}
          maxLength={DESCRIPTION_MAX}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder={labels.descriptionPlaceholder}
          disabled={pending}
          className={`${field} resize-y`}
          aria-describedby="edit-desc-hint"
        />
        <span id="edit-desc-hint" className="text-xs text-bone-faint">
          {fill(labels.descriptionHint, { max: DESCRIPTION_MAX })} ({[...description].length}/{DESCRIPTION_MAX})
        </span>
      </label>

      <p role="alert" className="text-sm font-medium text-rose empty:hidden">
        {error ?? ""}
      </p>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={pending}
          className="clip-notch-sm bg-crimson px-6 py-3 font-display text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-crimson-hot disabled:opacity-60"
        >
          {pending ? labels.saving : labels.save}
        </button>
        <button
          type="button"
          onClick={() => router.push(back)}
          disabled={pending}
          className="clip-notch-sm border border-steel-hi px-6 py-3 font-display text-xs font-semibold tracking-[0.14em] text-bone-dim uppercase transition-colors hover:text-bone"
        >
          {labels.cancel}
        </button>
      </div>
    </form>
  );
}
