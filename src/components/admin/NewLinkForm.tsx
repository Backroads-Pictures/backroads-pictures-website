"use client";

import { useState, useTransition } from "react";
import { createLink, type NewLinkState } from "@/app/admin/actions";
import CopyButton from "./CopyButton";

type DeckOption = { id: string; title: string };

const field =
  "w-full rounded-xl bg-brand-white px-4 py-3 text-[15px] text-brand-green ring-1 ring-brand-green/15 placeholder:text-brand-text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-green/40";

export default function NewLinkForm({ decks }: { decks: DeckOption[] }) {
  const [open, setOpen] = useState(false);
  // A fresh form each time ("Make another" starts over)
  const [round, setRound] = useState(0);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-full bg-brand-green px-5 py-2.5 text-[14px] font-medium text-brand-bg transition-opacity hover:opacity-90"
      >
        New link
      </button>
    );
  }

  return (
    <LinkForm
      key={round}
      decks={decks}
      onAnother={() => setRound((r) => r + 1)}
      onClose={() => setOpen(false)}
    />
  );
}

function LinkForm({ decks, onAnother, onClose }: { decks: DeckOption[]; onAnother: () => void; onClose: () => void }) {
  const [state, setState] = useState<NewLinkState>(null);
  const [pending, startTransition] = useTransition();
  const done = state?.ok === true;

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(async () => {
      setState(await createLink(null, data));
    });
  };

  return (
    <div className="w-full rounded-2xl bg-brand-white/60 ring-1 ring-brand-green/[0.07] p-6 md:p-7">
      {done ? (
        <div>
          <p className="text-[15px] font-semibold text-brand-green">Link ready for {state.client}</p>
          <p className="mt-1 text-[13px] text-brand-text-muted">{state.deck} deck. Paste it into your email.</p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <code className="flex-1 truncate rounded-xl bg-brand-white px-4 py-3 text-[14px] text-brand-green ring-1 ring-brand-green/15 font-[family-name:var(--font-mono)]">
              {state.url}
            </code>
            <CopyButton text={state.url} />
          </div>
          <div className="mt-5 flex gap-4 text-[14px]">
            <button
              type="button"
              className="font-medium text-brand-green underline underline-offset-4"
              onClick={onAnother}
            >
              Make another
            </button>
            <button type="button" className="text-brand-text-muted" onClick={onClose}>
              Done
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-[13px] text-brand-text-muted">Deck</span>
            <select name="deck" required defaultValue="" className={field}>
              <option value="" disabled>
                Choose a deck
              </option>
              {decks.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.title}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[13px] text-brand-text-muted">Client</span>
            <input name="client" required maxLength={120} placeholder="Company or person" className={field} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[13px] text-brand-text-muted">Contact (optional)</span>
            <input name="contact" maxLength={200} placeholder="Name or email" className={field} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[13px] text-brand-text-muted">Note (optional)</span>
            <input name="note" maxLength={500} placeholder="e.g. Follow-up after the Dec call" className={field} />
          </label>
          <div className="flex items-center gap-4 md:col-span-2">
            <button
              type="submit"
              disabled={pending}
              className="rounded-full bg-brand-green px-5 py-2.5 text-[14px] font-medium text-brand-bg transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {pending ? "Making link…" : "Make link"}
            </button>
            <button type="button" onClick={onClose} className="text-[14px] text-brand-text-muted">
              Cancel
            </button>
            {state && !state.ok && <p className="text-[14px] text-[#bc6c25]">{state.error}</p>}
          </div>
        </form>
      )}
    </div>
  );
}
