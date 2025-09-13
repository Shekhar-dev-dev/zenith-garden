import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 640);
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const lastScrollY = useRef(0);

  // Resize check
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 640);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Scroll hide/show logic + detect top vs scrolled
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      setIsScrolled(currentY > 0);

      if (currentY > lastScrollY.current && currentY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const styles = useMemo(
    () => ({
      gradientText: {
        backgroundImage: "linear-gradient(90deg,#d6dae3,#8b92a0)",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
      },
      link: {
        color: "#677d96",
        fontWeight: 500,
        textDecoration: "none",
        transition: "color 220ms ease",
        padding: window.innerWidth <= 640 ? "10px" : "8px 12px",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: window.innerWidth <= 640 ? "16px" : "18px",
      },
      btn: {
        background: "#0d0d0d",
        color: "#fff",
        borderRadius: 999,
        padding: window.innerWidth <= 640 ? "8px 14px" : "10px 16px",
        border: "1px solid rgba(255,255,255,0.06)",
        cursor: "pointer",
        transition:
          "background-color 220ms ease, box-shadow 220ms ease, transform 220ms ease, color 220ms ease",
        fontSize: window.innerWidth <= 640 ? "14px" : "16px",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
      },
    }),
    []
  );

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition:
          "transform 0.35s ease, opacity 0.35s ease, background 0.45s ease, border-color 0.45s ease",
        transform: isVisible ? "translateY(0)" : "translateY(-100%)",
        opacity: isVisible ? 1 : 0,
        background: isScrolled
          ? "linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.7) 100%)"
          : "transparent",
        backdropFilter: isScrolled ? "saturate(140%) blur(10px)" : "none",
        borderBottom: "1px solid",
        borderColor: isScrolled
          ? "rgba(86,101,241,0.15)"
          : "rgba(86,101,241,0)",
      }}
    >
      {/* Inner container */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "90%",
          maxWidth: 1280,
          margin: "0 auto",
          padding: window.innerWidth <= 640 ? "10px 0" : "14px 0",
        }}
      >
        {/* Brand */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate("/");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: window.innerWidth <= 640 ? 8 : 10,
            textDecoration: "none",
          }}
        >
          <div
            style={{
              width: window.innerWidth <= 640 ? 24 : 28,
              height: window.innerWidth <= 640 ? 24 : 28,
              borderRadius: 8,
              background: "#050f6c",
              boxShadow: "0 0 30px rgba(1, 5, 245, 0)",
            }}
          />
          <span
            style={{
              color: "#ffffff",
              fontWeight: 700,
              fontSize: window.innerWidth <= 640 ? 18 : 22,
            }}
          >
            Token Talent Labs
          </span>
        </a>

        {/* Desktop Links and CTA Button */}
        {!isMobile && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: window.innerWidth <= 1024 ? 12 : 16,
            }}
          >
            <nav
              style={{
                display: "flex",
                alignItems: "center",
                gap: window.innerWidth <= 1024 ? 12 : 16,
              }}
            >
              {[
                { to: "/our-roles", label: "Our Roles" },
                { to: "/why-landed", label: "Why TTL" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  style={styles.link}
                  onMouseOver={(e) => (e.currentTarget.style.color = "#fff")}
                  onMouseOut={(e) => (e.currentTarget.style.color = "#677d96")}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <button
              onClick={() => navigate("/pricing")}
              style={styles.btn}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = "#1a1f4b";
                e.currentTarget.style.boxShadow =
                  "0 4px 16px rgba(86, 101, 241, 0.3), 0 0 20px rgba(86, 101, 241, 0.2)";
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.color = "#e6e8ff";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = "#0d0d0d";
                e.currentTarget.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.2)";
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.color = "#fff";
              }}
            >
              Get Started
            </button>
          </div>
        )}

        {/* Mobile Menu Button (Hamburger) */}
        {isMobile && (
          <div
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              cursor: "pointer",
              padding: "8px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 5,
            }}
          >
            <span
              style={{
                width: 26,
                height: 2.5,
                background: "#fff",
                borderRadius: 2,
                transition: "all 0.3s ease",
                transform: mobileMenuOpen
                  ? "rotate(45deg) translate(5px, 5px)"
                  : "none",
              }}
            />
            <span
              style={{
                width: 26,
                height: 2.5,
                background: "#fff",
                borderRadius: 2,
                transition: "all 0.3s ease",
                opacity: mobileMenuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                width: 26,
                height: 2.5,
                background: "#fff",
                borderRadius: 2,
                transition: "all 0.3s ease",
                transform: mobileMenuOpen
                  ? "rotate(-45deg) translate(5px, -5px)"
                  : "none",
              }}
            />
          </div>
        )}
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && isMobile && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            backgroundColor: "rgba(0,0,0,0.95)",
            padding: window.innerWidth <= 640 ? "16px" : "20px",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            animation: "slideDown 0.3s ease",
          }}
        >
          {[
            { to: "/our-roles", label: "Our Roles" },
            { to: "/why-landed", label: "Why TTL" },
            { to: "/how-we-vet", label: "How We Vet" },
            { to: "/pricing", label: "Pricing" },
          ].map((link) => (
            <Link
              key={link.to}
              to={link.to}
              style={{ ...styles.link, padding: "12px", display: "block" }}
              onClick={() => setMobileMenuOpen(false)}
              onMouseOver={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseOut={(e) => (e.currentTarget.style.color = "#677d96")}
            >
              {link.label}
            </Link>
          ))}

          <button
            style={{ ...styles.btn, marginTop: 12 }}
            onClick={() => {
              setMobileMenuOpen(false);
              navigate("/pricing");
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = "#1a1f4b";
              e.currentTarget.style.boxShadow =
                "0 4px 16px rgba(86, 101, 241, 0.3), 0 0 20px rgba(86, 101, 241, 0.2)";
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.color = "#e6e8ff";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = "#0d0d0d";
              e.currentTarget.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.2)";
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.color = "#fff";
            }}
          >
            Get Started
          </button>
        </div>
      )}

      {/* Inline CSS for animation */}
      <style>
        {`
          @keyframes slideDown {
            from {
              transform: translateY(-10px);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }
        `}
      </style>
    </div>
  );
}