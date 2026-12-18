import type { Extension } from "@codemirror/state";
import { samarkandDay, samarkandNight } from "samarkand-codemirror-theme/src";

import type { Theme } from "../types";

export const SAMARKAND_CODEMIRROR_THEMES: Record<Theme, Extension> = {
  dark: samarkandNight,
  light: samarkandDay,
};
