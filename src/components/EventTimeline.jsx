import { formatDate } from "../lib/utils";
import { roleColor } from "../lib/roles";

// The letters and colours match the pins on the journey map
const EventTimeline = ({ events }) => (
  <ol>
    {events.map((event, index) => (
      <li key={event.id} className="relative flex gap-4 pb-8 last:pb-0">
        {index < events.length - 1 && (
          <span className="absolute left-[17px] top-9 bottom-0 w-0.5 bg-soil-200" />
        )}
        <span
          aria-hidden="true"
          className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-white font-bold"
          style={{ backgroundColor: roleColor(event.role) }}
        >
          {event.role[0]}
        </span>
        <div className="min-w-0">
          <h3 className="text-xl font-semibold leading-tight pt-1">
            {event.role}, {event.locationName}
          </h3>
          <p className="text-soil-600">{formatDate(event.date)}</p>
          <p className="mt-2">
            {event.description}. {event.details}
          </p>
        </div>
      </li>
    ))}
  </ol>
);

export default EventTimeline;
