import { useState } from "react";
import SectionTitle from "@/components/SectionTitle";

const facultyData = [
  {
    name: "Dr. Rajesh Verma",
    qualification: "Ph.D. Physics, IIT Delhi",
    experience: "18 Years",
    subject: "Physics",
    bio: "A former professor at IIT Delhi, Dr. Verma brings an extraordinary depth of understanding to classical and modern physics. His problem-solving workshops are legendary among students.",
    extendedBio: "Dr. Rajesh Verma completed his doctoral research in theoretical physics at IIT Delhi before joining the academic world full-time. Over a career spanning nearly two decades, he has mentored more than 800 students, of whom over 150 have secured seats at IITs. His pedagogical approach emphasises visual reasoning and first-principles thinking, making even the most abstract concepts accessible to young learners. Dr. Verma is also a published researcher with contributions to the Indian Journal of Physics and has served as a question paper reviewer for national-level examinations. Beyond the classroom, he is known for his calm demeanour, approachability, and the genuine interest he takes in each student's intellectual growth.",
  },
  {
    name: "Prof. Anita Desai",
    qualification: "M.Stat, ISI Kolkata",
    experience: "15 Years",
    subject: "Mathematics",
    bio: "An alumna of ISI Kolkata, Professor Desai's approach to mathematics is both elegant and deeply rigorous, building intuition through carefully structured problem sets.",
    extendedBio: "Professor Anita Desai graduated with distinction from the Indian Statistical Institute, Kolkata, before dedicating her career to competitive mathematics education. Her teaching philosophy centres on building mathematical intuition — she believes that students who truly understand a concept never forget it. Over 15 years, she has developed proprietary problem sets that progressively build complexity, ensuring students develop both speed and depth. Her students consistently rank among the top percentiles in mathematics sections of IIT-JEE. Professor Desai is also an advocate for increasing women's participation in STEM and regularly conducts outreach programmes for underprivileged students.",
  },
  {
    name: "Dr. Suresh Iyer",
    qualification: "Ph.D. Chemistry, IISc Bangalore",
    experience: "20 Years",
    subject: "Chemistry",
    bio: "With two decades of teaching experience, Dr. Iyer's systematic approach to organic chemistry has produced remarkable results, with over 200 IIT selections.",
    extendedBio: "Dr. Suresh Iyer holds a doctorate in organic chemistry from the Indian Institute of Science, Bangalore, and is widely regarded as one of the finest chemistry educators in the country. His systematic approach — which he calls 'mechanism-first chemistry' — ensures that students develop a deep understanding of reaction pathways rather than relying on memorisation. Over 20 years of teaching, Dr. Iyer has trained more than 1,200 students and contributed to the development of several widely-used chemistry textbooks. He is known for his extraordinary patience, his ability to simplify complex concepts, and his unwavering commitment to each student's success.",
  },
  {
    name: "Dr. Meera Nair",
    qualification: "MBBS, MD — AIIMS Delhi",
    experience: "14 Years",
    subject: "Biology",
    bio: "A medical research veteran, Dr. Nair brings clinical precision to biology education, producing exceptional NEET results year after year.",
    extendedBio: "Dr. Meera Nair completed her MBBS and MD at AIIMS Delhi before transitioning from clinical practice to education. Her unique background as a practising physician gives her biology lectures an authenticity that textbooks alone cannot provide. She weaves clinical case studies into her teaching, helping students see the real-world relevance of every concept they learn. Over 14 years, her students have consistently achieved scores above 350/360 in the biology section of NEET. Dr. Nair is also involved in medical education research and has published papers on innovative teaching methodologies for undergraduate biology.",
  },
  {
    name: "Prof. Vikram Malhotra",
    qualification: "M.Tech, IIT Bombay",
    experience: "16 Years",
    subject: "Mathematics",
    bio: "Prof. Malhotra specialises in advanced calculus and coordinate geometry, and is known for his engaging and highly structured lecture style.",
    extendedBio: "Professor Vikram Malhotra graduated from IIT Bombay with a specialisation in applied mathematics. His transition to competitive exam coaching was driven by a deep personal conviction that quality mathematics education should be accessible to all. Over 16 years, he has developed a lecture methodology that breaks down complex topics into intuitive building blocks. His signature 'Concept Trees' — visual maps that connect related mathematical ideas — have become a hallmark of the Ascend mathematics programme. Prof. Malhotra's students credit him with transforming their relationship with mathematics, turning anxiety into confidence and curiosity.",
  },
  {
    name: "Dr. Kavita Reddy",
    qualification: "Ph.D. Physical Chemistry, JNU",
    experience: "12 Years",
    subject: "Physical Chemistry",
    bio: "Dr. Reddy's expertise in physical chemistry and thermodynamics is complemented by her innovative use of visual aids and conceptual demonstrations.",
    extendedBio: "Dr. Kavita Reddy earned her doctorate from Jawaharlal Nehru University with a focus on thermodynamics and chemical kinetics. Her teaching style is distinguished by an innovative use of visual demonstrations and real-world analogies that make abstract chemical concepts tangible. She has designed and implemented a physical chemistry laboratory curriculum at Ascend that allows students to experience the principles they study in theory. Dr. Reddy is passionate about environmental chemistry and often integrates sustainability themes into her lectures, inspiring students to think beyond examinations. Her 12-year tenure at Ascend has been marked by consistently outstanding student performance and numerous teaching excellence awards.",
  },
  {
    name: "Prof. Anil Saxena",
    qualification: "M.Sc. Physics, BHU",
    experience: "22 Years",
    subject: "Physics",
    bio: "The most senior member of our faculty, Prof. Saxena's encyclopaedic knowledge of physics and decades of experience make him an invaluable mentor.",
    extendedBio: "Professor Anil Saxena is a veteran educator with over two decades of experience in competitive physics coaching. A gold medallist from Banaras Hindu University, he brings an encyclopaedic knowledge of classical mechanics, electromagnetism, and modern physics to the classroom. His teaching career has spanned multiple institutions, but he considers his time at Ascend Academy the most fulfilling. Prof. Saxena is known for his ability to connect with students of all ability levels, offering the same patience and dedication to a struggling student as to a prodigy. He has personally mentored over 50 students who went on to secure top-100 ranks in IIT-JEE, and his contributions to the academy's academic framework have been instrumental in shaping its reputation.",
  },
  {
    name: "Dr. Sneha Chatterjee",
    qualification: "Ph.D. Zoology, University of Calcutta",
    experience: "10 Years",
    subject: "Biology",
    bio: "Dr. Chatterjee brings a fresh, research-oriented approach to zoology and human physiology, making complex biological systems intuitive for NEET aspirants.",
    extendedBio: "Dr. Sneha Chatterjee completed her doctoral research in comparative zoology at the University of Calcutta and joined Ascend Academy to bring her research-oriented perspective to competitive exam preparation. Her lectures are known for their clarity, depth, and the seamless way she integrates evolutionary biology with human physiology. Dr. Chatterjee believes that biology is best understood through the lens of adaptation and natural selection, and this philosophical approach gives her students a conceptual framework that serves them well beyond the examination hall. In her decade at Ascend, she has built a reputation as one of the most approachable and dedicated members of the faculty.",
  },
];

const Team = () => {
  const [selectedFaculty, setSelectedFaculty] = useState<typeof facultyData[0] | null>(null);

  return (
    <main>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary">
        <div className="container-luxury">
          <p className="text-xs font-sans tracking-[0.3em] uppercase text-primary mb-4">Our Team</p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
            The Minds Behind<br />Every Success
          </h1>
          <div className="gold-divider-left" />
        </div>
      </section>

      {/* Faculty Grid */}
      <section className="section-spacing">
        <div className="container-luxury">
          <SectionTitle
            subtitle="Faculty"
            title="Distinguished Educators"
            description="Our faculty comprises some of the most accomplished educators in the country, united by a shared commitment to academic excellence."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {facultyData.map((f) => (
              <div
                key={f.name}
                className="luxury-card group cursor-pointer"
                onClick={() => setSelectedFaculty(f)}
              >
                <div className="w-full aspect-[3/4] bg-muted mb-6 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-b from-charcoal-light to-background flex items-center justify-center">
                    <span className="font-serif text-5xl text-primary/30">{f.name.charAt(0)}</span>
                  </div>
                </div>
                <h3 className="font-serif text-lg text-foreground mb-1">{f.name}</h3>
                <p className="text-xs text-primary tracking-wider uppercase mb-1">{f.qualification}</p>
                <p className="text-sm text-muted-foreground">{f.subject}</p>
                <p className="text-xs text-muted-foreground mt-1">{f.experience} Experience</p>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{f.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedFaculty && (
        <div
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setSelectedFaculty(null)}
        >
          <div
            className="bg-card border border-border max-w-2xl w-full max-h-[80vh] overflow-y-auto p-8 md:p-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-1">{selectedFaculty.name}</h2>
                <p className="text-xs text-primary tracking-wider uppercase">{selectedFaculty.qualification}</p>
              </div>
              <button
                onClick={() => setSelectedFaculty(null)}
                className="text-muted-foreground hover:text-foreground text-2xl leading-none"
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <div className="gold-divider-left mb-6" />
            <div className="space-y-2 mb-6">
              <p className="text-sm text-muted-foreground"><strong className="text-foreground">Subject:</strong> {selectedFaculty.subject}</p>
              <p className="text-sm text-muted-foreground"><strong className="text-foreground">Experience:</strong> {selectedFaculty.experience}</p>
            </div>
            <p className="text-muted-foreground leading-relaxed">{selectedFaculty.extendedBio}</p>
          </div>
        </div>
      )}
    </main>
  );
};

export default Team;
