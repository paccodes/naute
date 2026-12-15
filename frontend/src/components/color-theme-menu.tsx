import { useContext } from "react";

import { useDisclosure } from "../hooks";
import { COLOR_THEMES, type ColorTheme, ThemeContext } from "../theme";
import { cn } from "../utils";

const COLOR_THEME_OPTIONS = Object.values(COLOR_THEMES);

export const ColorThemeMenu = () => {
  const { colorTheme, setColorTheme } = useContext(ThemeContext);
  const { isOpen, ref, close, toggle } = useDisclosure();

  const handleOptionSelectFactory = (option: ColorTheme) => () => {
    setColorTheme(option.id);
    close();
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={toggle}
        className={cn(
          "flex size-9 items-center justify-center",
          "rounded-lg transition-colors",
          "text-ink-muted hover:bg-highlight hover:text-ink",
          isOpen && "bg-highlight text-ink",
        )}
        title="Change color theme"
        aria-label="Change color theme"
        aria-haspopup="menu"
        aria-expanded={isOpen}
      >
        <span className="material-icons-outlined text-xl">palette</span>
      </button>
      {isOpen && (
        <ul
          role="menu"
          className={cn(
            "absolute right-0 top-full z-10 mt-1",
            "min-w-36 overflow-hidden rounded-lg border",
            "border-edge bg-panel shadow-elevated",
          )}
        >
          {COLOR_THEME_OPTIONS.map((option) => {
            const isActive = colorTheme.id === option.id;

            return (
              <li key={option.id}>
                <button
                  role="menuitemradio"
                  aria-checked={isActive}
                  onClick={handleOptionSelectFactory(option)}
                  className={cn(
                    "flex w-full items-center justify-between gap-3",
                    "px-3.5 py-2.5 text-left text-sm transition-colors",
                    "hover:bg-active hover:text-active-fg",
                    isActive
                      ? "bg-accent/15 text-accent font-medium"
                      : "text-ink-dim",
                  )}
                >
                  <span>{option.label}</span>
                  {isActive && (
                    <span className="material-icons-outlined text-base">
                      check
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
