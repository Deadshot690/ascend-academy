import SectionTitle from "@/components/SectionTitle";

const upcomingEvents = [
  {
    title: "IIT-JEE Advanced 2025 — Strategy Masterclass",
    date: "15 March 2025",
    time: "10:00 AM — 1:00 PM",
    description: "A comprehensive session by our senior faculty on examination strategy, time management, and last-month revision planning for IIT-JEE Advanced 2025.",
  },
  {
    title: "NEET UG 2025 — Biology Intensive Workshop",
    date: "22 March 2025",
    time: "9:00 AM — 4:00 PM",
    description: "A full-day workshop focusing on high-yield biology topics, NCERT-based revision, and practice paper solving under examination conditions.",
  },
  {
    title: "Parent-Teacher Conference — Spring 2025",
    date: "5 April 2025",
    time: "11:00 AM — 3:00 PM",
    description: "An opportunity for parents to engage directly with our faculty, review student progress, and discuss personalised academic strategies.",
  },
];

const pastSeminars = [
  "National Mathematics Olympiad Preparation Seminar — December 2024",
  "Guest Lecture: Research Careers in India — Prof. Amit Shah, IIT Bombay — November 2024",
  "NEET 2024 Result Celebration & Alumni Interaction — October 2024",
  "Science Demonstration Day — Open to Public — September 2024",
  "Annual Academic Awards Ceremony 2024 — August 2024",
  "Foundation Programme Orientation for Class 8 — July 2024",
];

const workshops = [
  {
    title: "Problem-Solving Bootcamp",
    description: "An intensive weekend workshop that challenges students with advanced-level problems from IIT-JEE and international olympiad archives. Designed for top-performing scholars seeking to sharpen their competitive edge.",
  },
  {
    title: "Examination Temperament Workshop",
    description: "A specialised session on managing examination anxiety, building mental resilience, and developing the psychological composure required to perform optimally under pressure.",
  },
  {
    title: "NCERT Mastery Programme",
    description: "A focused revision workshop that systematically covers NCERT textbooks — the single most important resource for both NEET and board examinations — with an emphasis on conceptual clarity and application.",
  },
];

const Events = () => {
  return (
    <main>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary">
        <div className="container-luxury">
          <p className="text-xs font-sans tracking-[0.3em] uppercase text-primary mb-4">Events</p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
            Seminars, Workshops<br />& Milestones
          </h1>
          <div className="gold-divider-left" />
        </div>
      </section>

      {/* Upcoming */}
      <section className="section-spacing">
        <div className="container-luxury">
          <SectionTitle subtitle="Upcoming" title="Forthcoming Events" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event, i) => (
              <div key={i} className="luxury-card flex flex-col h-full">
                <span className="text-xs text-primary tracking-[0.2em] uppercase mb-4">{event.date}</span>
                <h3 className="font-serif text-xl text-foreground mb-2">{event.title}</h3>
                <p className="text-xs text-muted-foreground mb-4">{event.time}</p>
                <div className="gold-divider-left mb-4" />
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">{event.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Seminars */}
      <section className="section-spacing bg-secondary">
        <div className="container-luxury">
          <SectionTitle subtitle="Archive" title="Past Seminars & Lectures" />
          <div className="max-w-3xl mx-auto space-y-6">
            {pastSeminars.map((item, i) => (
              <div key={i} className="border-b border-border pb-4 flex items-start gap-4">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                <p className="text-muted-foreground leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workshops */}
      <section className="section-spacing">
        <div className="container-luxury">
          <SectionTitle subtitle="Workshops" title="Specialised Training Sessions" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {workshops.map((w, i) => (
              <div key={i} className="luxury-card">
                <h3 className="font-serif text-xl text-foreground mb-3">{w.title}</h3>
                <div className="gold-divider-left mb-4" />
                <p className="text-sm text-muted-foreground leading-relaxed">{w.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Annual Ceremony */}
      <section className="section-spacing bg-secondary">
        <div className="container-luxury text-center">
          <SectionTitle
            subtitle="Annual Tradition"
            title="The Ascend Awards Ceremony"
            description="Each year, we gather to honour the achievements of our scholars, recognise academic excellence, and celebrate the collective spirit that defines our institution. The ceremony brings together students, faculty, parents, and distinguished alumni in an evening of reflection and inspiration."
          />
        </div>
      </section>
    </main>
  );
};

export default Events;
