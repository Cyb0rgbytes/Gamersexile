"use client";

import { useActionState } from "react";
import { FormStatus, buttonClass } from "@/components/teams/fields";
import { setMarketingConsent } from "@/lib/account/actions";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { ActionState } from "@/lib/teams/config";

/* News-email consent switch: subscribe / unsubscribe in one click. */
export function MarketingForm({ t, tTeams, optedIn }: { t: Dictionary["auth"]["account"]; tTeams: Dictionary["teams"]; optedIn: boolean }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(setMarketingConsent, null);
  return (
    <form action={action}>
      {!optedIn && <input type="hidden" name="optIn" value="on" />}
      <p className="text-sm text-bone-dim">{optedIn ? t.emailsOn : t.emailsOff}</p>
      <button type="submit" disabled={pending} className={`${optedIn ? buttonClass.ghost : buttonClass.primary} mt-3`}>
        {optedIn ? t.unsubscribe : t.subscribe}
      </button>
      <FormStatus state={state} t={tTeams} success={t.emailsSaved} className="mt-2" />
    </form>
  );
}
