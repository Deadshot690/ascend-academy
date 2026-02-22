import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-secondary border-t border-border">
      <div className="container-luxury section-spacing">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
              Ascend<span className="text-primary">.</span>
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              A premier coaching institute committed to academic excellence, disciplined learning, and the holistic development of every scholar since 2012.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-sans font-medium tracking-[0.2em] uppercase text-primary mb-6">
              Quick Links
            </h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "About Us", path: "/about" },
                { label: "Our Courses", path: "/courses" },
                { label: "Faculty", path: "/team" },
                { label: "Contact", path: "/contact" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-xs font-sans font-medium tracking-[0.2em] uppercase text-primary mb-6">
              Programs
            </h4>
            <div className="flex flex-col gap-3">
              {["IIT-JEE Advanced", "NEET UG", "Foundation Programme", "Board Excellence"].map(
                (item) => (
                  <span key={item} className="text-sm text-muted-foreground">
                    {item}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-sans font-medium tracking-[0.2em] uppercase text-primary mb-6">
              Reach Us
            </h4>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <p>12, Academic Lane, Civil Lines</p>
              <p>New Delhi — 110054</p>
              <p>+91 98100 00000</p>
              <p>admissions@ascendacademy.in</p>
            </div>
          </div>
        </div>

        <div className="gold-divider mb-8" />
        <p className="text-center text-xs text-muted-foreground tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Ascend Academy. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
