"use client";

import { useFormStatus } from "react-dom";

export function SaveButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="g-btn" disabled={pending}>
      {pending ? "Enregistrement…" : "Enregistrer et publier"}
    </button>
  );
}
