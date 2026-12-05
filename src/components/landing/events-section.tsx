import { useEffect, useMemo, useState } from "react";
import { collection, getDocs, query } from "firebase/firestore";
import { db } from "@/firebase";
import EventCalendar, {
  type CalendarEvent,
  type EventTone,
} from "@/components/ui/event-calendar";

interface FirestoreEvent {
  id: string;
  title?: string;
  presenter?: string;
  status?: string;
  venue?: string;
  location?: string;
  date?: string | number | Date | { toDate: () => Date };
  time?: string;
  description?: string;
  ticketLink?: string;
}

function parseEventDate(date: FirestoreEvent["date"]): Date | null {
  if (!date) return null;
  const parsed =
    date instanceof Date
      ? date
      : typeof date === "object" && date !== null && "toDate" in date
        ? date.toDate()
        : new Date(date);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function toneForStatus(status?: string): EventTone {
  const value = status?.toLowerCase() ?? "";
  if (value.includes("live") || value.includes("open")) return "success";
  if (value.includes("soon") || value.includes("upcoming")) return "info";
  if (value.includes("cancel") || value.includes("sold")) return "warning";
  return "accent";
}

export function EventsSection() {
  const [events, setEvents] = useState<FirestoreEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const snapshot = await getDocs(query(collection(db, "events")));
        if (!active) return;
        setEvents(
          snapshot.docs.map((docSnap) => ({
            ...(docSnap.data() as Omit<FirestoreEvent, "id">),
            id: docSnap.id,
          })),
        );
        setErrorMessage(null);
      } catch (error) {
        console.error("Failed to load events:", error);
        if (active) {
          setErrorMessage("Events could not be loaded. Please try again later.");
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, []);

  const calendarEvents = useMemo(() => {
    const mapped: CalendarEvent[] = [];
    for (const event of events) {
      const date = parseEventDate(event.date);
      if (!date) continue;
      mapped.push({
        id: event.id,
        title: event.title?.trim() || "Guild event",
        date,
        time: event.time,
        description: event.description,
        location: event.venue ?? event.location,
        ticketLink: event.ticketLink,
        status: event.status,
        tone: toneForStatus(event.status),
      });
    }
    return mapped;
  }, [events]);

  const defaultSelected = useMemo(() => {
    if (calendarEvents.length === 0) return undefined;
    const sorted = [...calendarEvents].sort(
      (a, b) => a.date.getTime() - b.date.getTime(),
    );
    const upcoming = sorted.find((event) => event.date.getTime() >= Date.now());
    return upcoming?.date ?? sorted[0]?.date;
  }, [calendarEvents]);

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="border-y border-white/10 bg-white/[0.025]"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-amber-300 sm:text-sm">
              Learn, connect, move forward
            </p>
            <h2
              id="events-heading"
              className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl"
            >
              Guild events and meetups
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-6 text-white/55 sm:text-right">
            Browse the month, select a day, and open event details in the panel.
            New meetups appear here when the guild announces them.
          </p>
        </div>

        {isLoading ? (
          <p role="status" className="py-16 text-center text-sm text-white/50">
            Loading calendar…
          </p>
        ) : errorMessage ? (
          <p role="alert" className="py-16 text-center text-sm text-white/50">
            {errorMessage}
          </p>
        ) : (
          <EventCalendar
            defaultEvents={calendarEvents}
            defaultSelectedDate={defaultSelected}
            readOnly
          />
        )}

        {!isLoading && !errorMessage && calendarEvents.length === 0 && (
          <p className="mt-4 text-center text-xs text-white/40">
            No dated events yet — the calendar is ready for the next announcement.
          </p>
        )}
      </div>
    </section>
  );
}

export default EventsSection;
