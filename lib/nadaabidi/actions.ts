"use server";

import { redirect } from "next/navigation";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { DEFAULT_CONTENT, GAIN_STEPS, MAX_STEPS, type NadaContent } from "@/lib/nadaabidi/content";
import { NADA_KEY } from "@/lib/nadaabidi/queries";

const EDIT_PATH = "/admin/monsite/modifier";

function text(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").replace(/\s+/g, " ").trim().slice(0, 1500);
}

function lines(formData: FormData, key: string): string[] {
  return String(formData.get(key) ?? "")
    .split(/\r?\n/)
    .map((l) => l.trim().slice(0, 1500))
    .filter(Boolean)
    .slice(0, 40);
}

/** Longer texts: an empty line separates two of them. */
function blocks(formData: FormData, key: string): string[] {
  return String(formData.get(key) ?? "")
    .split(/\r?\n\s*\r?\n/)
    .map((b) => b.replace(/\s+/g, " ").trim().slice(0, 1500))
    .filter(Boolean)
    .slice(0, 40);
}

export async function saveNadaContent(formData: FormData) {
  await requireAdmin();

  const content = {} as Record<string, unknown>;
  for (const [key, fallback] of Object.entries(DEFAULT_CONTENT)) {
    if (typeof fallback === "string") content[key] = text(formData, key);
  }
  content.consultPoints = lines(formData, "consultPoints");
  content.skills = lines(formData, "skills");
  content.reviews = blocks(formData, "reviews");
  content.storyParagraphs = blocks(formData, "storyParagraphs");
  content.gainSteps = Array.from({ length: GAIN_STEPS }, (_, i) => ({
    when: text(formData, `gain${i}When`),
    time: text(formData, `gain${i}Time`),
    name: text(formData, `gain${i}Name`),
    text: text(formData, `gain${i}Text`),
    gain: text(formData, `gain${i}Gain`),
  })).filter((g) => g.name);
  content.steps = Array.from({ length: MAX_STEPS }, (_, i) => ({
    name: text(formData, `step${i}Name`),
    role: text(formData, `step${i}Role`),
    clients: text(formData, `step${i}Clients`),
  })).filter((s) => s.name);

  // The WhatsApp number is what brings clients in: refuse a broken one.
  const next = content as NadaContent;
  const digits = next.whatsapp.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) redirect(`${EDIT_PATH}?e=whatsapp`);
  if (!next.heroTitle || !next.price) redirect(`${EDIT_PATH}?e=vide`);

  const json = next as unknown as Prisma.InputJsonValue;
  const row = await prisma.siteContent.findUnique({ where: { key: NADA_KEY } });
  const previous = (row?.content ?? DEFAULT_CONTENT) as unknown as Prisma.InputJsonValue;
  await prisma.siteContent.upsert({
    where: { key: NADA_KEY },
    create: { key: NADA_KEY, content: json, previous },
    update: { content: json, previous },
  });
  redirect(`${EDIT_PATH}?ok=1`);
}

/** Swaps the current and previous versions (so undoing twice comes back). */
export async function undoNadaContent() {
  await requireAdmin();
  const row = await prisma.siteContent.findUnique({ where: { key: NADA_KEY } });
  if (row?.previous) {
    await prisma.siteContent.update({
      where: { key: NADA_KEY },
      data: { content: row.previous as Prisma.InputJsonValue, previous: row.content as Prisma.InputJsonValue },
    });
  }
  redirect(`${EDIT_PATH}?ok=2`);
}
