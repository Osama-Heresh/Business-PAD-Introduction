/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { en } from "./en";
import { ar } from "./ar";
import { TranslationSchema } from "../types";

export const translations: Record<"en" | "ar", TranslationSchema> = {
  en,
  ar
};

export type Language = "en" | "ar";
