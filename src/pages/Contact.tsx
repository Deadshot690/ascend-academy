import { useState } from "react";
import SectionTitle from "@/components/SectionTitle";
import { MessageCircle } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    programme: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Static demo — no submission
    alert("Thank you for your interest. This is a static demo site.");
  };

  return (
    <main>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary">
        <div className="container-luxury">
          <p className="text-xs font-sans tracking-[0.3em] uppercase text-primary mb-4">Get in Touch</p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
            Begin Your Journey<br />With Us
          </h1>
          <div className="gold-divider-left" />
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-spacing">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left — Info */}
            <div>
              <SectionTitle subtitle="Contact Information" title="We Are Here For You" align="left" />
              <div className="space-y-8">
                <div>
                  <h4 className="text-xs font-sans tracking-[0.2em] uppercase text-primary mb-3">Address</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    12, Academic Lane, Civil Lines<br />
                    New Delhi — 110054<br />
                    India
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-sans tracking-[0.2em] uppercase text-primary mb-3">Phone</h4>
                  <p className="text-muted-foreground">+91 98100 00000</p>
                  <p className="text-muted-foreground">+91 11 2345 6789</p>
                </div>
                <div>
                  <h4 className="text-xs font-sans tracking-[0.2em] uppercase text-primary mb-3">Email</h4>
                  <p className="text-muted-foreground">admissions@ascendacademy.in</p>
                  <p className="text-muted-foreground">info@ascendacademy.in</p>
                </div>
                <div>
                  <h4 className="text-xs font-sans tracking-[0.2em] uppercase text-primary mb-3">Office Hours</h4>
                  <p className="text-muted-foreground">Monday — Saturday: 8:00 AM — 7:00 PM</p>
                  <p className="text-muted-foreground">Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Right — Form */}
            <div>
              <SectionTitle subtitle="Enquiry Form" title="Send Us a Message" align="left" />
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="text-xs font-sans tracking-[0.15em] uppercase text-muted-foreground mb-2 block">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-secondary border border-border px-4 py-3 text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                    required
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-sans tracking-[0.15em] uppercase text-muted-foreground mb-2 block">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-secondary border border-border px-4 py-3 text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-sans tracking-[0.15em] uppercase text-muted-foreground mb-2 block">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-secondary border border-border px-4 py-3 text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-sans tracking-[0.15em] uppercase text-muted-foreground mb-2 block">
                    Programme of Interest
                  </label>
                  <select
                    value={formData.programme}
                    onChange={(e) => setFormData({ ...formData, programme: e.target.value })}
                    className="w-full bg-secondary border border-border px-4 py-3 text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="">Select a programme</option>
                    <option value="jee">IIT-JEE Advanced Programme</option>
                    <option value="neet">NEET UG Intensive</option>
                    <option value="foundation">Foundation Programme</option>
                    <option value="board">Board Excellence Programme</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-sans tracking-[0.15em] uppercase text-muted-foreground mb-2 block">
                    Message
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={5}
                    className="w-full bg-secondary border border-border px-4 py-3 text-foreground text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                  />
                </div>
                <button type="submit" className="btn-primary-luxury">
                  Submit Enquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-secondary">
        <div className="container-luxury py-16">
          <div className="w-full h-[400px] bg-muted border border-border overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.0345340983384!2d77.2167!3d28.6448!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM4JzQxLjMiTiA3N8KwMTMnMDAuMSJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ascend Academy Location"
            />
          </div>
        </div>
      </section>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/919810000000"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-40 w-14 h-14 bg-[#25D366] flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-200"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="text-foreground" size={28} />
      </a>
    </main>
  );
};

export default Contact;
