import SectionTitle from "@/components/SectionTitle";

const About = () => {
  return (
    <main>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary">
        <div className="container-luxury">
          <p className="text-xs font-sans tracking-[0.3em] uppercase text-primary mb-4">About Us</p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
            A Legacy of Academic<br />Excellence
          </h1>
          <div className="gold-divider-left" />
        </div>
      </section>

      {/* History */}
      <section className="section-spacing">
        <div className="container-luxury">
          <SectionTitle subtitle="Our Story" title="The Institution That Built Scholars" align="left" />
          <div className="max-w-4xl space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              Ascend Academy was established in 2012 by a group of distinguished educators who shared a common belief: that India's brightest students deserved more than conventional coaching. What began as a modest tutorial centre in Civil Lines has since grown into one of the most respected coaching institutes in the country, with a track record of producing top-ranking scholars year after year.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              From its inception, the institution has been guided by the principle that genuine academic excellence cannot be manufactured through shortcuts. Our founders — alumni of IIT Delhi, AIIMS, and the Indian Statistical Institute — understood that true learning requires patience, rigour, and an uncompromising commitment to conceptual depth. This philosophy continues to define everything we do.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Over the past decade, Ascend Academy has trained more than 5,000 students, producing 120 top-100 rankers across IIT-JEE and NEET examinations. Our alumni are today pursuing their careers at the most prestigious institutions in India and abroad — a testament to the enduring value of the education they received within our walls.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Yet, for us, numbers tell only part of the story. What truly defines Ascend Academy is the culture we have built: one that values discipline, intellectual curiosity, ethical conduct, and the holistic development of every scholar who walks through our doors. We measure our success not merely by examination results, but by the quality of mind and character we help shape.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-spacing bg-secondary">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-4">Our Vision</h3>
              <div className="gold-divider-left mb-6" />
              <p className="text-muted-foreground leading-relaxed mb-4">
                To be recognised as India's most trusted and respected institution for competitive examination preparation — an academy where academic rigour, ethical values, and individual mentorship converge to produce scholars of the highest calibre.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We envision an educational environment where every student is empowered to discover their intellectual potential and channelise it towards meaningful achievement, not merely in examinations, but in life.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-4">Our Mission</h3>
              <div className="gold-divider-left mb-6" />
              <p className="text-muted-foreground leading-relaxed mb-4">
                To deliver an uncompromising standard of academic training through a faculty of exceptional educators, a curriculum designed for depth over breadth, and a mentorship model that treats every student as an individual with unique strengths and challenges.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We are committed to maintaining the highest ethical standards in education, ensuring transparency in our processes, and fostering a learning community built on mutual respect, discipline, and shared ambition.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Philosophy */}
      <section className="section-spacing">
        <div className="container-luxury">
          <SectionTitle subtitle="Philosophy" title="The Ascend Method" align="left" />
          <div className="max-w-4xl space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              At Ascend Academy, we do not subscribe to the prevailing culture of mass-scale coaching that prioritises volume over value. Our class sizes are deliberately limited — no more than thirty students per batch — to ensure that every scholar receives the attention and guidance they deserve.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our pedagogical approach is rooted in the Socratic tradition: we encourage questioning, critical analysis, and the pursuit of understanding over memorisation. Every concept is taught from first principles, building layers of complexity that prepare students not just for a single examination, but for a lifetime of rigorous intellectual engagement.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Regular assessments, personalised performance tracking, and one-on-one mentorship sessions form the backbone of our academic framework. We believe that continuous feedback, delivered with empathy and precision, is the single most powerful tool in education.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-spacing bg-secondary">
        <div className="container-luxury">
          <SectionTitle subtitle="Why Ascend" title="What Sets Us Apart" />
          <div className="max-w-4xl mx-auto space-y-8">
            {[
              { title: "Limited Batch Sizes", desc: "No more than 30 students per batch, ensuring personalised attention and mentorship for every scholar." },
              { title: "Faculty of Distinction", desc: "Our educators are alumni of IIT, AIIMS, and ISI with a minimum of 12 years of teaching experience." },
              { title: "Proven Track Record", desc: "120+ top-100 rankers in IIT-JEE and NEET over the past decade, with a 95% success rate." },
              { title: "Holistic Development", desc: "Beyond academics, we invest in building character, discipline, and intellectual resilience." },
              { title: "Transparent Processes", desc: "No hidden fees, no misleading advertisements, no inflated results. We let our alumni speak for us." },
              { title: "Individual Mentorship", desc: "Every student is assigned a dedicated mentor who tracks their progress, addresses concerns, and provides guidance throughout their journey." },
            ].map((item, i) => (
              <div key={i} className="border-b border-border pb-6">
                <h4 className="font-serif text-xl text-foreground mb-2">{item.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
