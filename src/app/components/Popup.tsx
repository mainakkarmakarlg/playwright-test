"use client";

import { useState } from "react";

type PopupProps = {
  title: string;
  testId: string;
  /**
   * Omit to make the popup unclosable: the × and Cancel buttons still render
   * and still register clicks, but nothing dismisses the dialog.
   */
  onClose?: () => void;
};

export default function Popup({ title, testId, onClose }: PopupProps) {
  const [name, setName] = useState("");
  const [savedName, setSavedName] = useState<string | null>(null);
  const [clickCount, setClickCount] = useState(0);
  const [closeAttempts, setCloseAttempts] = useState(0);

  const closable = onClose !== undefined;

  const handleCloseClick = () => {
    setCloseAttempts((attempts) => attempts + 1);
    onClose?.();
  };

  return (
    // The overlay deliberately has no click handler: clicking outside the
    // dialog must not dismiss it.
    <div
      data-testid={`${testId}-overlay`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${testId}-title`}
        data-testid={testId}
        onClick={() => setClickCount((count) => count + 1)}
        className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl dark:bg-zinc-900"
      >
        <div className="flex items-start justify-between gap-4">
          <h2
            id={`${testId}-title`}
            data-testid={`${testId}-title`}
            className="text-xl font-semibold text-black dark:text-zinc-50"
          >
            {title}
          </h2>
          <button
            type="button"
            aria-label="Close popup"
            data-testid={`${testId}-close-button`}
            onClick={handleCloseClick}
            className="rounded px-2 text-2xl leading-none text-zinc-500 hover:bg-zinc-100 hover:text-black dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            ×
          </button>
        </div>

        <p
          data-testid={`${testId}-text`}
          className="mt-3 text-zinc-600 dark:text-zinc-400"
        >
          {closable
            ? "This popup is used for Playwright practice. Clicking anywhere inside this popup should NOT close it."
            : "This popup cannot be closed. The × and Cancel buttons do nothing — it stays open until you reload the page."}
        </p>

        <label
          htmlFor={`${testId}-input`}
          className="mt-6 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
        >
          Your name
        </label>
        <input
          id={`${testId}-input`}
          data-testid={`${testId}-input`}
          type="text"
          placeholder="Type something..."
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-black outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-400"
        />

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            data-testid={`${testId}-save-button`}
            onClick={() => setSavedName(name)}
            className="rounded-md bg-black px-4 py-2 font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-black dark:hover:bg-zinc-200"
          >
            Save
          </button>
          <button
            type="button"
            data-testid={`${testId}-cancel-button`}
            onClick={handleCloseClick}
            className="rounded-md border border-zinc-300 px-4 py-2 font-medium text-black hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-800"
          >
            Cancel
          </button>
        </div>

        {savedName !== null && (
          <p
            data-testid={`${testId}-saved-message`}
            className="mt-4 text-sm font-medium text-green-700 dark:text-green-400"
          >
            Saved: {savedName || "(empty)"}
          </p>
        )}

        <p
          data-testid={`${testId}-click-count`}
          className="mt-4 border-t border-zinc-200 pt-4 text-sm text-zinc-500 dark:border-zinc-800"
        >
          Clicks inside popup: {clickCount}
        </p>

        {!closable && (
          <p
            data-testid={`${testId}-close-attempts`}
            className="mt-1 text-sm text-zinc-500"
          >
            Close attempts: {closeAttempts}
          </p>
        )}
      </div>
    </div>
  );
}
