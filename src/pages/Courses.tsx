import SectionTitle from "@/components/SectionTitle";
import { Link } from "react-router-dom";

const coursesData = [
  {
    title: "IIT-JEE Advanced Programme",
    overview: "Our flagship two-year programme designed for students aspiring to secure admission to the Indian Institutes of Technology. This intensive course combines rigorous problem-solving training with deep conceptual understanding across Physics, Chemistry, and Mathematics.",
    whoFor: "Students in Class 11 and 12 aiming for top ranks in IIT-JEE Advanced",
    duration: "2 Years (Class 11 + Class 12)",
    syllabus: [
      "Classical Mechanics & Rotational Dynamics",
      "Electromagnetism & Electromagnetic Induction",
      "Organic Chemistry — Reaction Mechanisms & Synthesis",
      "Inorganic Chemistry — Coordination Compounds & Metallurgy",
      "Algebra, Trigonometry & Complex Numbers",
      "Calculus — Differential & Integral",
      "Coordinate Geometry & 3D Geometry",
    ],
    fee: "₹2,40,000 per annum (inclusive of study material and assessments)",
  },
  {
    title: "NEET UG Intensive Programme",
    overview: "A comprehensive preparation programme for the National Eligibility cum Entrance Test, covering Biology, Chemistry, and Physics with a focus on NCERT-aligned conceptual depth and extensive practice.",
    whoFor: "Students in Class 11 and 12 aspiring to secure admission to premier medical colleges",
    duration: "2 Years (Class 11 + Class 12)",
    syllabus: [
      "Human Physiology & Anatomy",
      "Genetics & Molecular Biology",
      "Plant Physiology & Ecology",
      "Organic & Inorganic Chemistry for NEET",
      "Physics — Mechanics, Optics & Modern Physics",
      "NCERT-based comprehensive revision modules",
    ],
    fee: "₹2,00,000 per annum (inclusive of study material and assessments)",
  },
  {
    title: "Foundation Programme (Classes 8–10)",
    overview: "An early-start programme that builds robust foundations in Mathematics and Science, preparing young scholars for competitive examinations while ensuring excellence in board examinations.",
    whoFor: "Students in Classes 8, 9, and 10 seeking early preparation for IIT-JEE / NEET",
    duration: "1–3 Years (depending on entry class)",
    syllabus: [
      "Advanced Mathematics — Number Theory, Algebra & Geometry",
      "Science — Physics & Chemistry Fundamentals",
      "Logical Reasoning & Analytical Thinking",
      "Board Examination Preparation (CBSE / ICSE)",
      "Introduction to Competitive Problem-Solving",
    ],
    fee: "₹1,20,000 per annum (inclusive of study material)",
  },
  {
    title: "Board Excellence Programme",
    overview: "A focused programme for Class 12 students seeking exceptional performance in CBSE and ISC board examinations, with targeted preparation in all subjects.",
    whoFor: "Class 12 students focused on board examination excellence",
    duration: "1 Year",
    syllabus: [
      "Subject-wise NCERT Mastery",
      "Sample Paper & Previous Year Analysis",
      "Time Management & Exam Strategy",
      "Weak Area Identification & Targeted Improvement",
    ],
    fee: "₹80,000 per annum (inclusive of study material)",
  },
];

const Courses = () => {
  return (
    <main>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary">
        <div className="container-luxury">
          <p className="text-xs font-sans tracking-[0.3em] uppercase text-primary mb-4">Programmes</p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
            Academic Programmes<br />of Distinction
          </h1>
          <div className="gold-divider-left" />
          <p className="text-muted-foreground max-w-2xl mt-6 leading-relaxed">
            Every programme at Ascend Academy is the product of years of pedagogical refinement, designed to meet the exacting demands of India's most competitive examinations.
          </p>
        </div>
      </section>

      {/* Courses */}
      <section className="section-spacing">
        <div className="container-luxury space-y-20">
          {coursesData.map((course, i) => (
            <article key={i} className="border-b border-border pb-16 last:border-b-0">
              <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-4">{course.title}</h2>
              <div className="gold-divider-left mb-6" />

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-6">
                  <div>
                    <h4 className="text-xs font-sans tracking-[0.2em] uppercase text-primary mb-3">Overview</h4>
                    <p className="text-muted-foreground leading-relaxed">{course.overview}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-sans tracking-[0.2em] uppercase text-primary mb-3">Who Is This For</h4>
                    <p className="text-muted-foreground leading-relaxed">{course.whoFor}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-sans tracking-[0.2em] uppercase text-primary mb-3">Syllabus Highlights</h4>
                    <ul className="space-y-2">
                      {course.syllabus.map((item, j) => (
                        <li key={j} className="text-muted-foreground text-sm flex items-start gap-3">
                          <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="luxury-card">
                    <h4 className="text-xs font-sans tracking-[0.2em] uppercase text-primary mb-3">Duration</h4>
                    <p className="text-foreground font-serif text-lg">{course.duration}</p>
                  </div>
                  <div className="luxury-card">
                    <h4 className="text-xs font-sans tracking-[0.2em] uppercase text-primary mb-3">Fee Structure</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">{course.fee}</p>
                  </div>
                  <Link to="/contact" className="btn-primary-luxury w-full text-center">
                    Enrol Now
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Courses;
