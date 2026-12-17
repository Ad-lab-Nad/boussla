import { prisma } from "@/lib/prisma";
import { DEFAULT_CONTENT, parseNadaContent, type NadaContent } from "@/lib/nadaabidi/content";

export const NADA_KEY = "nadaabidi";

/** For the public page: never fails, a database problem shows the defaults. */
export async function getNadaContent(): Promise<NadaContent> {
  try {
    const row = await prisma.siteContent.findUnique({ where: { key: NADA_KEY }, select: { content: true } });
    return row ? parseNadaContent(row.content) : DEFAULT_CONTENT;
  } catch (error) {
    console.error("nadaabidi content unavailable, serving defaults", error);
    return DEFAULT_CONTENT;
  }
}

/** For the editor: errors surface, so defaults can't be saved over real texts. */
export async function getNadaContentForEdit() {
  const row = await prisma.siteContent.findUnique({ where: { key: NADA_KEY } });
  return {
    content: row ? parseNadaContent(row.content) : DEFAULT_CONTENT,
    updatedAt: row?.updatedAt ?? null,
    canUndo: Boolean(row?.previous),
  };
}
