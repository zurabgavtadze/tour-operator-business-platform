import type { Tour } from "@/lib/demo-data";

type Props = {
  tours: Tour[];
};

function formatShortDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "short"
  }).format(new Date(`${value}T00:00:00.000Z`));
}

export function DepartureTable({ tours }: Props) {
  const rows = tours.flatMap((tour) =>
    tour.departures.map((departure) => ({
      ...departure,
      tourTitle: tour.title,
      tourId: tour.id
    }))
  );

  return (
    <section className="section-block" aria-labelledby="departure-table-title">
      <div className="section-heading">
        <span>Capacity model</span>
        <h2 id="departure-table-title">Departure availability</h2>
        <p>
          Demo inventory rows show the product thinking behind capacity-aware
          travel commerce interfaces.
        </p>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Tour</th>
              <th>Dates</th>
              <th>Reserved</th>
              <th>Available</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>
                  <strong>{row.tourTitle}</strong>
                  <span>{row.tourId}</span>
                </td>
                <td>
                  {formatShortDate(row.startDate)} - {formatShortDate(row.endDate)}
                </td>
                <td>
                  {row.reserved}/{row.capacity}
                </td>
                <td>{row.capacity - row.reserved}</td>
                <td>EUR {row.price.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
