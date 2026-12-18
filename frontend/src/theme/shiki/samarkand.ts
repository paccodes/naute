import type { ThemeRegistration } from "shiki";

import type { ShikiTheme, Theme } from "../types";

const importNightTheme = () =>
  import("samarkand-vscode-theme/themes/samarkand-night-color-theme.json");

const importDayTheme = () =>
  import("samarkand-vscode-theme/themes/samarkand-day-color-theme.json");

const createShikiTheme = (
  name: string,
  importTheme: typeof importNightTheme,
): ShikiTheme => ({
  name,
  load: async () => {
    const { semanticTokenColors: _semanticTokenColors, ...theme } = (
      await importTheme()
    ).default;

    return { ...theme, name } as ThemeRegistration;
  },
});

export const SAMARKAND_SHIKI_THEMES: Record<Theme, ShikiTheme> = {
  dark: createShikiTheme("samarkand-night", importNightTheme),
  light: createShikiTheme("samarkand-day", importDayTheme),
};
