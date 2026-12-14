"use client";

import { useState } from "react";
import { ALLERGENS } from "@/lib/allergens";
import Shell from "../Shell";
import { useToast } from "../ui";
import { type Prefs, usePrefs } from "../usePrefs";

export default function SettingsPage() {
  return (
    <Shell title="Settings" intro="Your allergies and daily nutrition goals. Recipes and your meal plan use them.">
      {() => <Settings />}
    </Shell>
  );
}

const GOALS: { key: "calorieGoal" | "proteinGoal" | "carbsGoal" | "fatGoal"; label: string; unit: string; hint: string }[] = [
  { key: "calorieGoal", label: "Calories", unit: "cal", hint: "e.g. 2000" },
  { key: "proteinGoal", label: "Protein", unit: "g", hint: "e.g. 120" },
  { key: "carbsGoal", label: "Carbs", unit: "g", hint: "e.g. 250" },
  { key: "fatGoal", label: "Fat", unit: "g", hint: "e.g. 70" },
];

function Settings() {
  const { prefs, save } = usePrefs();
  // Start from the saved settings; the form keeps its own copy until Save.
  const [draft, setDraft] = useState<Prefs>(prefs);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const toast = useToast();

  const toggleAllergen = (key: string) =>
    setDraft((d) => ({ ...d, allergens: d.allergens.includes(key) ? d.allergens.filter((k) => k !== key) : [...d.allergens, key] }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const err = await save(draft);
    setBusy(false);
    setError(err);
    if (!err) toast.show("Settings saved.");
  };

  return (
    <form onSubmit={submit}>
      <section className="panel stack">
        <div>
          <h2>Allergies</h2>
          <p className="muted small" style={{ marginTop: 4 }}>
            Pick anything you or the people you cook for can&apos;t eat.
          </p>
        </div>
        <div className="chips" role="group" aria-label="Allergies">
          {ALLERGENS.map((a) => (
            <button key={a.key} type="button" className="chip" aria-pressed={draft.allergens.includes(a.key)} onClick={() => toggleAllergen(a.key)}>
              {a.label}
            </button>
          ))}
        </div>
        <label className="check">
          <input type="checkbox" aria-label="Hide recipes that contain my allergens" checked={draft.hideAllergens} onChange={(e) => setDraft((d) => ({ ...d, hideAllergens: e.target.checked }))} />
          <span>
            Hide recipes that contain these
            <span className="muted small"> (otherwise they&apos;re shown with a warning)</span>
          </span>
        </label>
        <p className="muted small">
          FridgeFirst checks ingredient names. It can&apos;t see brands, labels or cross-contamination, so always read the package for serious allergies.
        </p>
      </section>

      <section className="panel stack section">
        <div>
          <h2>Daily goals</h2>
          <p className="muted small" style={{ marginTop: 4 }}>
            Optional. Your meal plan compares each day&apos;s food to these. Leave a box empty to skip it.
          </p>
        </div>
        <div className="grid-2">
          {GOALS.map((g) => (
            <div key={g.key}>
              <label htmlFor={g.key}>
                {g.label} ({g.unit})
              </label>
              <input
                id={g.key}
                type="number"
                inputMode="numeric"
                min="0"
                max="10000"
                placeholder={g.hint}
                value={draft[g.key] ?? ""}
                onChange={(e) => {
                  const v = parseInt(e.target.value, 10);
                  setDraft((d) => ({ ...d, [g.key]: v > 0 ? v : null }));
                }}
              />
            </div>
          ))}
        </div>
      </section>

      {error && <p className="notice error section">{error}</p>}
      <button className="btn primary block section" disabled={busy}>
        {busy ? "Saving…" : "Save settings"}
      </button>
      {toast.node}
    </form>
  );
}
