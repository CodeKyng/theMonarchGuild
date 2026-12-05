import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock3,
  MapPin,
} from "lucide-react";
import { cn } from "cn";

export type EventTone = "accent" | "neutral" | "info" | "success" | "warning";

export interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  time?: string;
  description?: string;
  location?: string;
  ticketLink?: string;
  status?: string;
  tone?: EventTone;
}

export interface EventCalendarProps {
  defaultEvents?: CalendarEvent[];
  defaultSelectedDate?: Date;
  className?: string;
  /** Read-only public view (no create/edit). Default true for marketing pages. */
  readOnly?: boolean;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const toneStyles: Record<EventTone, string> = {
  accent: "bg-amber-400/20 text-amber-100 border-amber-300/30",
  neutral: "bg-white/10 text-white/80 border-white/15",
  info: "bg-sky-400/15 text-sky-100 border-sky-300/25",
  success: "bg-emerald-400/15 text-emerald-100 border-emerald-300/25",
  warning: "bg-orange-400/15 text-orange-100 border-orange-300/25",
};

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function monthLabel(date: Date) {
  return date.toLocaleDateString(undefined, { month: "long", year: "numeric" });
}

function buildMonthCells(view: Date) {
  const year = view.getFullYear();
  const month = view.getMonth();
  const first = new Date(year, month, 1);
  const startOffset = first.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: Array<{ date: Date; inMonth: boolean }> = [];

  for (let i = 0; i < startOffset; i++) {
    const d = new Date(year, month, i - startOffset + 1);
    cells.push({ date: d, inMonth: false });
  }
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({ date: new Date(year, month, day), inMonth: true });
  }
  while (cells.length % 7 !== 0) {
    const last = cells[cells.length - 1]!.date;
    cells.push({
      date: new Date(last.getFullYear(), last.getMonth(), last.getDate() + 1),
      inMonth: false,
    });
  }
  return cells;
}

/**
 * Monthly event planner in the style of 21st.dev Event Calendar:
 * grid of days with event chips + side panel for the selected day.
 */
export function EventCalendar({
  defaultEvents = [],
  defaultSelectedDate,
  className,
  readOnly = true,
}: EventCalendarProps) {
  const today = startOfDay(new Date());
  const [viewMonth, setViewMonth] = useState(
    () =>
      new Date(
        (defaultSelectedDate ?? today).getFullYear(),
        (defaultSelectedDate ?? today).getMonth(),
        1,
      ),
  );
  const [selected, setSelected] = useState(
    () => startOfDay(defaultSelectedDate ?? today),
  );

  const eventsByDay = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    for (const event of defaultEvents) {
      const key = startOfDay(event.date).toISOString();
      const list = map.get(key) ?? [];
      list.push(event);
      map.set(key, list);
    }
    for (const list of map.values()) {
      list.sort((a, b) => (a.time ?? "").localeCompare(b.time ?? ""));
    }
    return map;
  }, [defaultEvents]);

  const cells = useMemo(() => buildMonthCells(viewMonth), [viewMonth]);
  const selectedKey = selected.toISOString();
  const dayEvents = eventsByDay.get(selectedKey) ?? [];

  function shiftMonth(delta: number) {
    setViewMonth(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1),
    );
  }

  return (
    <div
      className={cn(
        "grid w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0c0e14] lg:grid-cols-[1.4fr_0.85fr]",
        className,
      )}
    >
      <div className="border-b border-white/10 p-4 sm:p-6 lg:border-b-0 lg:border-r">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
            {monthLabel(viewMonth)}
          </h3>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              aria-label="Previous month"
              className="grid size-9 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-amber-300/40 hover:text-amber-200"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMonth(new Date(today.getFullYear(), today.getMonth(), 1));
                setSelected(today);
              }}
              className="h-9 rounded-full border border-white/15 px-3 text-xs font-medium text-white/70 transition hover:border-amber-300/40 hover:text-amber-200"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => shiftMonth(1)}
              aria-label="Next month"
              className="grid size-9 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-amber-300/40 hover:text-amber-200"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        <div className="mb-2 grid grid-cols-7 gap-1 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-white/35 sm:text-xs">
          {WEEKDAYS.map((day) => (
            <div key={day} className="py-2">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {cells.map(({ date, inMonth }) => {
            const key = startOfDay(date).toISOString();
            const dayList = eventsByDay.get(key) ?? [];
            const isSelected = sameDay(date, selected);
            const isToday = sameDay(date, today);

            return (
              <button
                key={key + String(inMonth)}
                type="button"
                onClick={() => setSelected(startOfDay(date))}
                className={cn(
                  "flex min-h-[4.5rem] flex-col items-stretch rounded-xl border p-1.5 text-left transition sm:min-h-[5.25rem] sm:p-2",
                  inMonth
                    ? "border-white/10 bg-white/[0.02] hover:border-amber-300/25"
                    : "border-transparent bg-transparent text-white/25",
                  isSelected && "border-amber-300/50 bg-amber-400/10",
                  isToday && !isSelected && "ring-1 ring-inset ring-amber-300/30",
                )}
              >
                <span
                  className={cn(
                    "mb-1 text-xs font-medium tabular-nums",
                    isSelected ? "text-amber-200" : "text-white/70",
                    !inMonth && "text-white/25",
                  )}
                >
                  {date.getDate()}
                </span>
                <div className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-hidden">
                  {dayList.slice(0, 2).map((event) => (
                    <span
                      key={event.id}
                      className={cn(
                        "truncate rounded border px-1 py-0.5 text-[9px] font-medium leading-tight sm:text-[10px]",
                        toneStyles[event.tone ?? "accent"],
                      )}
                    >
                      {event.title}
                    </span>
                  ))}
                  {dayList.length > 2 && (
                    <span className="text-[9px] text-white/40">
                      +{dayList.length - 2} more
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <aside className="flex min-h-[280px] flex-col p-4 sm:p-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-300/80">
          Selected day
        </p>
        <h4 className="mt-2 text-xl font-semibold text-white">
          {selected.toLocaleDateString(undefined, {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </h4>
        <p className="mt-1 text-xs text-white/40">
          {dayEvents.length === 0
            ? "No guild events on this day"
            : `${dayEvents.length} event${dayEvents.length === 1 ? "" : "s"}`}
        </p>

        <div className="mt-5 flex-1 space-y-3 overflow-y-auto pr-1">
          {dayEvents.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-8 text-center text-sm text-white/40">
              Pick another day or check back when new meetups are announced.
            </div>
          ) : (
            dayEvents.map((event) => (
              <article
                key={event.id}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <h5 className="text-sm font-semibold text-white sm:text-base">
                    {event.title}
                  </h5>
                  {event.status && (
                    <span className="shrink-0 rounded-full border border-amber-200/25 px-2 py-0.5 text-[9px] uppercase tracking-wider text-amber-200/80">
                      {event.status}
                    </span>
                  )}
                </div>
                {(event.time || event.location) && (
                  <ul className="mt-3 space-y-1.5 text-xs text-white/55">
                    {event.time && (
                      <li className="flex items-center gap-2">
                        <Clock3 className="size-3.5 shrink-0 text-amber-300/80" />
                        {event.time}
                      </li>
                    )}
                    {event.location && (
                      <li className="flex items-center gap-2">
                        <MapPin className="size-3.5 shrink-0 text-amber-300/80" />
                        {event.location}
                      </li>
                    )}
                  </ul>
                )}
                {event.description && (
                  <p className="mt-3 text-xs leading-5 text-white/50">
                    {event.description}
                  </p>
                )}
                {event.ticketLink && (
                  <a
                    href={event.ticketLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-amber-200 transition hover:text-amber-100"
                  >
                    Details / tickets
                    <ArrowUpRight className="size-3.5" />
                  </a>
                )}
              </article>
            ))
          )}
        </div>

        {!readOnly && (
          <p className="mt-4 text-[10px] text-white/30">
            Editing is available in the staff console.
          </p>
        )}
      </aside>
    </div>
  );
}

export default EventCalendar;
