import SectionTitle from "@/components/SectionTitle";
import BlogCard from "@/components/BlogCard";

const blogPosts = [
  {
    title: "The Art of Systematic Revision: A Framework for Competitive Examination Success",
    excerpt: "Revision is not repetition. It is the deliberate, structured process of reinforcing neural pathways to ensure that knowledge is not merely stored, but readily accessible under examination conditions. In this article, we explore a three-phase revision methodology that has consistently produced results for our scholars.",
    date: "12 February 2025",
    featured: true,
  },
  {
    title: "Why Conceptual Depth Matters More Than Speed in IIT-JEE Preparation",
    excerpt: "The most common mistake we observe in JEE aspirants is the premature pursuit of speed at the expense of understanding. True speed is a consequence of depth, not a substitute for it.",
    date: "28 January 2025",
  },
  {
    title: "NEET 2025: What Changes to Expect and How to Prepare",
    excerpt: "With recent reforms in the medical entrance examination framework, NEET 2025 is expected to bring significant changes. Here is what our faculty recommends.",
    date: "15 January 2025",
  },
  {
    title: "The Role of Mental Health in Academic Performance",
    excerpt: "Academic pressure, when not managed thoughtfully, can undermine even the most talented student. We discuss evidence-based strategies for maintaining psychological wellbeing during intensive preparation.",
    date: "2 January 2025",
  },
  {
    title: "Building Problem-Solving Intuition in Mathematics",
    excerpt: "The difference between a good student and a great one often lies in mathematical intuition — the ability to sense the right approach before formally working through a problem.",
    date: "18 December 2024",
  },
  {
    title: "From Foundation to Advanced: Planning a Three-Year Preparation Journey",
    excerpt: "Students who begin their preparation in Class 9 or 10 enjoy a significant structural advantage. This article outlines how to make the most of early-start preparation.",
    date: "5 December 2024",
  },
  {
    title: "The Ascend Study Circle: How Peer Learning Accelerates Growth",
    excerpt: "Our study circle programme pairs students across ability levels, creating a collaborative learning environment that benefits both mentor and mentee.",
    date: "20 November 2024",
  },
];

const Blog = () => {
  return (
    <main>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary">
        <div className="container-luxury">
          <p className="text-xs font-sans tracking-[0.3em] uppercase text-primary mb-4">Insights</p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
            Academic Perspectives<br />& Strategy
          </h1>
          <div className="gold-divider-left" />
        </div>
      </section>

      {/* Blog Grid */}
      <section className="section-spacing">
        <div className="container-luxury">
          <SectionTitle subtitle="Latest Articles" title="From the Ascend Journal" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, i) => (
              <BlogCard key={i} {...post} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Blog;
