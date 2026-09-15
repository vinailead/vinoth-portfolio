import { NAV_ITEMS } from "./nav-items";

export function NavRail({ activeId }: { activeId: string }) {
  return (
    <nav
      aria-label="Primary"
      className="fixed inset-y-0 left-0 hidden w-20 flex-col items-center gap-2 border-r border-outline-variant bg-surface py-8 md:flex"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = item.id === activeId;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={isActive ? "page" : undefined}
            className={`flex w-16 flex-col items-center gap-1 rounded-2xl px-2 py-3 text-xs font-medium transition-colors ${
              isActive
                ? "bg-secondary-container text-on-secondary-container"
                : "text-on-surface-variant hover:bg-surface-variant"
            }`}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
