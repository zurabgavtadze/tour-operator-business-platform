import type { Tour } from "@/lib/demo-data";

type Props = {
  tour: Tour;
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(`${value}T00:00:00.000Z`));
}

export function TourCard({ tour }: Props) {
  const nextDeparture = tour.departures[0];
  const availableSeats = nextDeparture.capacity - nextDeparture.reserved;

  return (
    <article className="tour-card">
      <div className={`tour-media tour-media-${tour.color}`} aria-hidden="true">
        <span>{tour.style}</span>
      </div>
      <div className="tour-card-body">
        <div className="tour-meta">
          <span>{tour.style}</span>
          <span>{tour.days} days</span>
        </div>
        <h3>{tour.title}</h3>
        <p>{tour.summary}</p>
        <dl className="fact-grid">
          <div>
            <dt>Route</dt>
            <dd>{tour.route}</dd>
          </div>
          <div>
            <dt>Next departure</dt>
            <dd>{formatDate(nextDeparture.startDate)}</dd>
          </div>
          <div>
            <dt>Seats</dt>
            <dd>
              {nextDeparture.reserved}/{nextDeparture.capacity} reserved
            </dd>
          </div>
          <div>
            <dt>Available</dt>
            <dd>{availableSeats} seats</dd>
          </div>
        </dl>
        <div className="tour-card-footer">
          <strong>EUR {nextDeparture.price.toLocaleString()} pp</strong>
          <button type="button">View itinerary</button>
        </div>
      </div>
    </article>
  );
}
