import type { Lang } from "@/lib/i18n";
import type { QText } from "./types";
import { DE } from "./de";
import { EN } from "./en";
import { FR } from "./fr";
import { IT } from "./it";

export type { QText } from "./types";

export const QUESTION_TEXTS: Partial<Record<Lang, Record<string, QText>>> = { de: DE, en: EN, fr: FR, it: IT };
