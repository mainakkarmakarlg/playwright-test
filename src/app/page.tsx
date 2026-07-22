"use client";

import { useState } from "react";
import Popup from "./components/Popup";

type OpenPopup = "closable" | "unclosable" | null;

export default function Home() {
  const [openPopup, setOpenPopup] = useState<OpenPopup>(null);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 bg-zinc-50 p-8 font-sans dark:bg-black">
      <h1
        data-testid="page-heading"
        className="text-4xl font-semibold tracking-tight text-black dark:text-zinc-50"
      >
        Playwright Demo
      </h1>

      <p className="max-w-md text-center text-zinc-600 dark:text-zinc-400">
        Two popups to practice against. The first closes only via × or Cancel.
        The second cannot be closed at all.
      </p>

      <div className="flex flex-col gap-4 sm:flex-row">
        <button
          type="button"
          data-testid="open-popup-button"
          onClick={() => setOpenPopup("closable")}
          className="rounded-full bg-black px-6 py-3 font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-black dark:hover:bg-zinc-200"
        >
          Open Popup
        </button>

        <button
          type="button"
          data-testid="open-unclosable-popup-button"
          onClick={() => setOpenPopup("unclosable")}
          className="rounded-full border border-zinc-300 px-6 py-3 font-medium text-black hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-900"
        >
          Open Unclosable Popup
        </button>
      </div>

      {openPopup === "closable" && (
        <Popup
          title="Sample Popup"
          testId="popup"
          onClose={() => setOpenPopup(null)}
        />
      )}

      {openPopup === "unclosable" && (
        <Popup title="Unclosable Popup" testId="unclosable-popup" />
      )}
    </div>
  );
}




