export type Departure = {
  id: string;
  startDate: string;
  endDate: string;
  capacity: number;
  reserved: number;
  price: number;
};

export type Tour = {
  id: string;
  style: string;
  title: string;
  route: string;
  days: number;
  summary: string;
  color: string;
  departures: Departure[];
};

export const tours: Tour[] = [
  {
    id: "TOUR-101",
    style: "Cultural Heritage",
    title: "Crossroads Heritage Journey",
    route: "Capital City to Mountain Monasteries",
    days: 6,
    summary:
      "A small-group route combining old towns, countryside lunches, guided heritage walks, and flexible free time.",
    color: "heritage",
    departures: [
      {
        id: "dep-101-a",
        startDate: "2026-07-06",
        endDate: "2026-07-11",
        capacity: 12,
        reserved: 3,
        price: 1290
      },
      {
        id: "dep-101-b",
        startDate: "2026-08-17",
        endDate: "2026-08-22",
        capacity: 12,
        reserved: 7,
        price: 1290
      }
    ]
  },
  {
    id: "TOUR-204",
    style: "Food & Wine",
    title: "Regional Table Discovery",
    route: "Vineyards, Villages, and Family Kitchens",
    days: 5,
    summary:
      "A culinary tour designed around local producers, market visits, shared meals, and relaxed pacing.",
    color: "culinary",
    departures: [
      {
        id: "dep-204-a",
        startDate: "2026-09-05",
        endDate: "2026-09-09",
        capacity: 10,
        reserved: 5,
        price: 980
      },
      {
        id: "dep-204-b",
        startDate: "2026-10-03",
        endDate: "2026-10-07",
        capacity: 10,
        reserved: 2,
        price: 980
      }
    ]
  },
  {
    id: "TOUR-318",
    style: "Adventure",
    title: "Highland Expedition Route",
    route: "Remote Valleys and Alpine Roads",
    days: 9,
    summary:
      "A higher-intensity itinerary with mountain drives, scenic hikes, guesthouses, and expert local support.",
    color: "adventure",
    departures: [
      {
        id: "dep-318-a",
        startDate: "2026-08-10",
        endDate: "2026-08-18",
        capacity: 8,
        reserved: 6,
        price: 1680
      },
      {
        id: "dep-318-b",
        startDate: "2026-09-14",
        endDate: "2026-09-22",
        capacity: 8,
        reserved: 1,
        price: 1680
      }
    ]
  }
];

export const workflowSteps = [
  {
    title: "Request",
    copy: "Collect traveller intent, requested departure, party size, and contact preference."
  },
  {
    title: "Seat Hold",
    copy: "Validate capacity and reserve seats for a limited manager-controlled window."
  },
  {
    title: "Payment Follow-up",
    copy: "Track offline payment references and communication status without exposing payment logic."
  },
  {
    title: "Confirmed",
    copy: "Move paid bookings into a durable confirmed state for operations."
  }
];
