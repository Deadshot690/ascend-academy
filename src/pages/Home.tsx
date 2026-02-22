import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import heroBg from "@/assets/hero-bg.jpg";
import facultyRajesh from "@/assets/faculty-rajesh.jpg";
import facultyAnita from "@/assets/faculty-anita.jpg";
import facultySuresh from "@/assets/faculty-suresh.jpg";
import facultyMeera from "@/assets/faculty-meera.jpg";
import SectionTitle from "@/components/SectionTitle";
import CourseCard from "@/components/CourseCard";
import FacultyCard from "@/components/FacultyCard";
import StatCounter from "@/components/StatCounter";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const testimonials = [
  {
    quote: "Ascend Academy transformed my approach to competitive examinations. The faculty's unwavering dedication and systematic methodology ensured that I was prepared not merely for the examination, but for a lifetime of disciplined thinking.",
    name: "Arjun Mehta",
    detail: "AIR 42, IIT-JEE Advanced 2024",
  },
  {
    quote: "The personalised mentorship I received at Ascend was unparalleled. Every doubt was addressed, every weakness fortified. I owe my success in NEET to the extraordinary team behind this institution.",
    name: "Priya Sharma",
    detail: "NEET UG — 710/720, 2024",
  },
  {
    quote: "What distinguishes Ascend from every other institute is the culture of excellence they cultivate. It is not coaching — it is mentorship in the truest sense of the word.",
    name: "Rohan Kapoor",
    detail: "AIR 15, IIT-JEE Advanced 2023",
  },
];

const courses = [
  {
    title: "IIT-JEE Advanced Programme",
    description:
      "A rigorous two-year programme designed for students aspiring to secure a position among the nation's finest engineering minds. Our curriculum integrates advanced problem-solving techniques with conceptual depth.",
    duration: "2 Years",
  },
  {
    title: "NEET UG Intensive",
    description:
      "Comprehensive medical entrance preparation that combines systematic biology, chemistry, and physics training with regular performance assessments and personalised mentorship.",
    duration: "1–2 Years",
  },
  {
    title: "Foundation Programme",
    description:
      "For students in classes 8–10, this programme builds a strong academic foundation in mathematics and science, preparing young scholars for competitive examinations ahead.",
    duration: "1–3 Years",
  },
];

const faculty = [
  { name: "Dr. Rajesh Verma", subject: "Physics", experience: "18 Years", bio: "Former IIT Delhi professor with a passion for making complex physical concepts accessible through elegant problem-solving frameworks.", imageUrl: facultyRajesh },
  { name: "Prof. Anita Desai", subject: "Mathematics", experience: "15 Years", bio: "An alumna of ISI Kolkata, Professor Desai brings an unparalleled depth of mathematical reasoning to her students.", imageUrl: facultyAnita },
  { name: "Dr. Suresh Iyer", subject: "Chemistry", experience: "20 Years", bio: "Renowned for his systematic approach to organic chemistry, Dr. Iyer has mentored over 200 IIT selections.", imageUrl: facultySuresh },
  { name: "Dr. Meera Nair", subject: "Biology", experience: "14 Years", bio: "A medical research veteran, Dr. Nair's clinical approach to biology has produced exceptional NEET results year after year.", imageUrl: facultyMeera },
];

const Home = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const coursesRef = useScrollReveal<HTMLDivElement>({ stagger: 0.15, y: 50 });
  const facultyRef = useScrollReveal<HTMLDivElement>({ stagger: 0.2, y: 60 });
  const authorityTextRef = useScrollReveal<HTMLDivElement>({ stagger: 0.12, y: 30 });
  const ctaRef = useScrollReveal<HTMLDivElement>({ y: 40 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-sub", { y: 30, opacity: 0, duration: 0.6 })
        .from(".hero-headline", { y: 80, opacity: 0, duration: 1.2, ease: "power4.out" }, "-=0.3")
        .from(".hero-headline .text-primary", { scale: 1.1, opacity: 0, duration: 0.8, ease: "elastic.out(1, 0.5)" }, "-=0.5")
        .from(".hero-desc", { y: 20, opacity: 0, duration: 0.8 }, "-=0.4")
        .from(".hero-btn", { y: 30, opacity: 0, duration: 0.6, stagger: 0.2 }, "-=0.3");

      // Subtle parallax on hero bg
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 20,
          ease: "none",
          scrollTrigger: undefined,
        });
        const onScroll = () => {
          const scrollY = window.scrollY;
          if (bgRef.current) {
            gsap.set(bgRef.current, { y: scrollY * 0.3 });
          }
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
      }
    }, heroRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main>
      {/* Hero */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img ref={bgRef} src={heroBg} alt="" className="w-full h-full object-cover scale-110" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
        </div>
        <div className="container-luxury relative z-10 py-32">
          <div className="max-w-2xl">
            <p className="hero-sub text-xs font-sans tracking-[0.3em] uppercase text-primary mb-6">
              Est. 2012 — Premier Coaching Institute
            </p>
            <h1 className="hero-headline font-serif text-4xl md:text-5xl lg:text-7xl text-foreground leading-[1.1] mb-6">
              Where Scholars Are{" "}
              <span className="text-primary">Forged</span>
            </h1>
            <p className="hero-desc text-muted-foreground text-base md:text-lg leading-relaxed mb-10 max-w-lg">
              For over a decade, Ascend Academy has remained committed to nurturing disciplined, result-oriented scholars through rigorous academic training and personalised mentorship.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/courses" className="hero-btn btn-primary-luxury text-base px-10 py-5 shadow-[0_0_30px_hsl(var(--primary)/0.2)] flex-1 text-center">
                Explore Courses
              </Link>
              <Link to="/contact" className="hero-btn btn-outline-luxury text-base px-10 py-5 flex-1 text-center">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Authority */}
      <section className="section-spacing bg-secondary">
        <div className="container-luxury">
          <SectionTitle
            subtitle="Our Legacy"
            title="Building Academic Excellence Since 2012"
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-12">
            <div ref={authorityTextRef} className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                Ascend Academy was founded with a singular vision: to create an institution where academic rigour is complemented by ethical values and disciplined scholarship. Over the past decade, we have grown from a modest tutorial centre into one of the most respected coaching institutes in the region.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our philosophy rests on the conviction that every student possesses extraordinary potential. It is the responsibility of the educator to identify, cultivate, and channel that potential towards meaningful academic achievement. We do not believe in rote learning or examination shortcuts.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Instead, we invest in building deep conceptual understanding, analytical thinking, and the intellectual resilience required to excel in the most demanding competitive examinations in the country.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <StatCounter end={10} suffix="+" label="Years Experience" />
              <StatCounter end={5000} suffix="+" label="Students Trained" />
              <StatCounter end={95} suffix="%" label="Success Rate" />
              <StatCounter end={120} suffix="+" label="Toppers" />
            </div>
          </div>
        </div>
      </section>

      {/* Courses Preview */}
      <section className="section-spacing">
        <div className="container-luxury">
          <SectionTitle
            subtitle="Programmes"
            title="Academic Programmes of Distinction"
            description="Each programme is meticulously designed to address the specific demands of India's most competitive examinations."
          />
          <div ref={coursesRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <CourseCard key={course.title} {...course} />
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Preview */}
      <section className="section-spacing bg-secondary">
        <div className="container-luxury">
          <SectionTitle
            subtitle="Faculty"
            title="Guided by the Finest Minds"
            description="Our faculty comprises distinguished educators with decades of experience in nurturing top-ranking scholars."
          />
          <div ref={facultyRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {faculty.map((f) => (
              <FacultyCard key={f.name} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-spacing relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-primary/40" />
        <div className="container-luxury">
          <SectionTitle subtitle="Testimonials" title="Voices of Our Alumni" />
          <div className="max-w-3xl mx-auto text-center min-h-[200px] flex flex-col items-center justify-center">
            <blockquote className="font-serif text-xl md:text-2xl text-foreground italic leading-relaxed mb-8 transition-opacity duration-700">
              "{testimonials[currentTestimonial].quote}"
            </blockquote>
            <div className="gold-divider mb-4" />
            <p className="text-sm text-foreground font-medium">{testimonials[currentTestimonial].name}</p>
            <p className="text-xs text-primary tracking-wider">{testimonials[currentTestimonial].detail}</p>
            <div className="flex gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentTestimonial(i)}
                  className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                    i === currentTestimonial ? "bg-primary" : "bg-border"
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-t from-transparent to-primary/40" />
      </section>

      {/* Final CTA */}
      <section className="section-spacing bg-secondary">
        <div ref={ctaRef} className="container-luxury text-center">
          <p className="text-xs font-sans tracking-[0.3em] uppercase text-primary mb-6">
            Now Enrolling
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-8">
            Admissions Open for 2025 Batch
          </h2>
          <div className="gold-divider mb-8" />
          <p className="text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
            Secure your place among the next generation of scholars. Limited seats available across all programmes.
          </p>
          <Link to="/contact" className="btn-primary-luxury text-base px-10 py-5">
            Begin Your Journey
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
