import { DepartureTable } from "@/components/DepartureTable";
import { TourCard } from "@/components/TourCard";
import { tours, workflowSteps } from "@/lib/demo-data";

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a href="#tours" className="brand">
          Tour Operator Platform
        </a>
        <nav aria-label="Main navigation">
          <a href="#tours">Tours</a>
          <a href="#workflow">Workflow</a>
          <a href="#architecture">Architecture</a>
        </nav>
      </header>

      <section className="hero">
        <div>
          <span className="eyebrow">Public recruitment-safe showcase</span>
          <h1>Commercial travel platform frontend for tour operators</h1>
          <p>
            A sanitized Next.js and TypeScript showcase demonstrating product cards,
            capacity-aware departures, responsive layouts, and business workflow
            thinking without exposing proprietary production systems.
          </p>
          <div className="hero-actions">
            <a href="#tours">Explore UI</a>
            <a href="#architecture">View architecture</a>
          </div>
        </div>
        <aside className="hero-panel" aria-label="Platform highlights">
          <div>
            <span>Frontend</span>
            <strong>Next.js App Router</strong>
          </div>
          <div>
            <span>Language</span>
            <strong>TypeScript</strong>
          </div>
          <div>
            <span>UI</span>
            <strong>Reusable business components</strong>
          </div>
          <div>
            <span>Data</span>
            <strong>Sanitized demo records</strong>
          </div>
        </aside>
      </section>

      <section id="tours" className="section-block">
        <div className="section-heading">
          <span>Catalogue UI</span>
          <h2>Reusable tour cards</h2>
          <p>
            Cards are designed for scanability: route, trip length, next departure,
            seat availability, and price are visible without opening a detail page.
          </p>
        </div>
        <div className="tour-grid">
          {tours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </section>

      <DepartureTable tours={tours} />

      <section id="workflow" className="section-block">
        <div className="section-heading">
          <span>Operations thinking</span>
          <h2>Reservation workflow model</h2>
          <p>
            This public version describes the business flow at a high level. Private
            admin screens, payment handling, and production reservation logic are not
            included.
          </p>
        </div>
        <div className="workflow-grid">
          {workflowSteps.map((step, index) => (
            <article key={step.title} className="workflow-card">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="architecture" className="section-block architecture">
        <div className="section-heading">
          <span>Engineering notes</span>
          <h2>What this repository demonstrates</h2>
        </div>
        <ul>
          <li>Component-first frontend architecture for a commercial travel product.</li>
          <li>Typed demo data models for tours, departures, and inventory display.</li>
          <li>Responsive layouts tuned for repeated business workflows.</li>
          <li>Public-safe implementation with no real assets, users, secrets, or admin code.</li>
        </ul>
      </section>
    </main>
  );
}
