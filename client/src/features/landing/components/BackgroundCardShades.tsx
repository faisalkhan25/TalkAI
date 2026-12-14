import { BACKGROUND_GHOST_CARDS } from "../constants/recallStages";

export function BackgroundCardShades() {
  return (
    <div
      aria-hidden="true"
      className="bg-card-field pointer-events-none fixed inset-0 z-0 grid select-none grid-cols-6 content-center gap-3.5 overflow-hidden p-4 sm:grid-cols-9 lg:grid-cols-12"
    >
      {BACKGROUND_GHOST_CARDS.map((card) => (
        <div
          key={card.id}
          className="ghost-card flex h-[68px] flex-col justify-between rounded-xl p-2.5"
        >
          <div className="flex items-center justify-between">
            <span className="ghost-line h-1.5 w-7 rounded-full" />
            <span
              className={`${card.hasAccent ? "ghost-dot" : "ghost-line"} h-2 w-2 rounded-full`}
            />
          </div>
          <div className="space-y-1.5">
            <div className={`ghost-line h-1.5 rounded-full ${card.lineWidthClass}`} />
            <div className="ghost-line h-1.5 w-1/2 rounded-full opacity-70" />
          </div>
        </div>
      ))}
    </div>
  );
}

