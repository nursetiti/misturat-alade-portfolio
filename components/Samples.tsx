/**
 * Recreated demonstrations for work that is confidential in its real form.
 * Every entry here is invented. Both components carry a visible "sample" label.
 */

type CalendarRow = {
  day: string;
  time: string;
  entry: string;
  check: "ok" | "conflict" | "follow-up";
  note: string;
};

const calendarRows: CalendarRow[] = [
  { day: "Mon", time: "09:00", entry: "Team check-in", check: "ok", note: "Confirmed. Room booked." },
  { day: "Mon", time: "11:00", entry: "Partner meeting", check: "follow-up", note: "Agenda not yet received. Request by Friday." },
  { day: "Tue", time: "10:00", entry: "School visit", check: "conflict", note: "Overlaps with 10:30 call. Travel time not allowed for." },
  { day: "Tue", time: "10:30", entry: "Interview call", check: "conflict", note: "Propose moving to Wed 14:00, which is free." },
  { day: "Thu", time: "13:00", entry: "Board preparation", check: "follow-up", note: "Papers needed by Wed close of day." },
  { day: "Fri", time: "15:00", entry: "Funder call", check: "ok", note: "Dial-in link attached to invite." },
];

const checkStyle: Record<CalendarRow["check"], { label: string; className: string }> = {
  ok: { label: "Clear", className: "text-forest" },
  conflict: { label: "Conflict", className: "text-accent" },
  "follow-up": { label: "Follow up", className: "text-pending" },
};

export function CalendarReviewSample() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
        <caption className="sr-only">
          Illustrative weekly calendar review with invented entries, showing conflicts and follow-ups.
        </caption>
        <thead>
          <tr className="border-b border-ink">
            <th scope="col" className="py-2.5 pr-4 font-medium">Day</th>
            <th scope="col" className="py-2.5 pr-4 font-medium">Time</th>
            <th scope="col" className="py-2.5 pr-4 font-medium">Entry</th>
            <th scope="col" className="py-2.5 pr-4 font-medium">Check</th>
            <th scope="col" className="py-2.5 font-medium">Action</th>
          </tr>
        </thead>
        <tbody>
          {calendarRows.map((row) => (
            <tr key={`${row.day}-${row.time}`} className="border-b border-line align-top">
              <td className="py-3 pr-4 text-ink-soft">{row.day}</td>
              <td className="py-3 pr-4 tabular-nums text-ink-soft">{row.time}</td>
              <td className="py-3 pr-4 text-ink">{row.entry}</td>
              <td className={`py-3 pr-4 font-medium ${checkStyle[row.check].className}`}>
                {checkStyle[row.check].label}
              </td>
              <td className="py-3 text-ink-soft">{row.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const dailyChecks = [
  { area: "Office", item: "Office open, clean and in working order" },
  { area: "Office", item: "Power and internet working" },
  { area: "Meals", item: "Meal arrangements checked and confirmed for today's headcount" },
  { area: "Schedule", item: "Today's activities checked for clashes in time and space" },
  { area: "Schedule", item: "Tomorrow's schedule reviewed; anything unconfirmed flagged" },
  { area: "Team", item: "Team requests noted and followed up" },
];

export function DailyOperationsSample() {
  return (
    <ul className="divide-y divide-line border-y border-ink text-sm">
      {dailyChecks.map((c) => (
        <li key={c.item} className="grid grid-cols-[5.5rem_1fr_auto] items-baseline gap-4 py-3">
          <span className="eyebrow">{c.area}</span>
          <span className="text-ink">{c.item}</span>
          <span aria-hidden className="h-3.5 w-3.5 border border-ink" />
        </li>
      ))}
    </ul>
  );
}
