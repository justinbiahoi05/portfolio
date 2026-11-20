import { z } from "zod";
import type { Locale } from "@/lib/i18n/locales";

export const projectFrontmatterSchema = z.object({
  title: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  summary: z.string().min(1),
  category: z.string().min(1),
  order: z.number().int().optional(),
  date: z.union([z.string(), z.date()]).optional(),
  year: z.coerce.string().optional(),
  role: z.string().optional(),
  status: z.string().optional(),
  stack: z.array(z.string()).default([]),
  externalUrl: z
    .url()
    .refine((value) => value.startsWith("https://"))
    .optional(),
  externalLabel: z.string().optional(),
  visual: z
    .enum(["remote", "media", "storage", "vision", "farm", "news", "scan"])
    .default("storage"),
});

export const aboutFrontmatterSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
});
export interface LocalizedContentFields {
  locale: Locale;
  translationKey: string;
}
export type ProjectEntry = z.infer<typeof projectFrontmatterSchema> &
  LocalizedContentFields & { body: string };
export type AboutEntry = z.infer<typeof aboutFrontmatterSchema> &
  LocalizedContentFields & { body: string };
