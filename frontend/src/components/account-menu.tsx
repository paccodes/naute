import { useDisclosure } from "../hooks";
import { cn } from "../utils";

interface Props {
  email: string;
  onLogout: () => void;
}

export const AccountMenu = ({ email, onLogout }: Props) => {
  const { isOpen, ref, close, toggle } = useDisclosure();

  const handleLogout = () => {
    close();
    onLogout();
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={toggle}
        className={cn(
          "flex size-9 items-center justify-center rounded-full",
          "bg-accent/15 text-accent text-sm font-semibold uppercase",
          "hover:bg-accent/25 transition-colors",
        )}
        title="Account"
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={isOpen}
      >
        {email.charAt(0)}
      </button>
      {isOpen && (
        <div
          role="menu"
          className={cn(
            "absolute right-0 top-full z-10 mt-1",
            "min-w-56 overflow-hidden rounded-lg border",
            "border-edge bg-panel shadow-elevated",
          )}
        >
          <div className="border-edge border-b px-3.5 py-2.5">
            <p className="text-ink-faint text-xs">Signed in as</p>
            <p className="text-ink truncate text-sm font-medium">{email}</p>
          </div>
          <button
            role="menuitem"
            onClick={handleLogout}
            className={cn(
              "flex w-full items-center gap-2",
              "px-3.5 py-2.5 text-left text-sm transition-colors",
              "text-ink-dim hover:bg-danger-dim hover:text-danger",
            )}
          >
            <span className="material-icons-outlined text-lg">logout</span>
            Sign out
          </button>
        </div>
      )}
    </div>
  );
};
