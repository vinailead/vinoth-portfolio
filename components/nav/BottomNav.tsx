import { NAV_ITEMS } from "./nav-items";

export function BottomNav({ activeId }: { activeId: string }) {
  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 flex justify-around border-t border-outline-variant bg-surface py-2 md:hidden"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = item.id === activeId;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={isActive ? "page" : undefined}
            className={`flex flex-col items-center gap-0.5 rounded-xl px-3 py-1 text-[11px] font-medium ${
              isActive
                ? "bg-secondary-container text-on-secondary-container"
                : "text-on-surface-variant"
            }`}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
