import { useEffect, useState, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Baby,
  Facebook,
  Instagram,
  Clock3,
  HeartPulse,
  MapPin,
  Menu,
  MessageCircle,
  Package,
  Pill,
  Phone,
  ShieldCheck,
  X,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import pharmacistConsultation from "@/assets/careplus-pharmacist-consultation.jpg";
import pharmacyExterior from "@/assets/careplus-pharmacy-exterior.jpg";
import pharmacyLogo from "@/assets/careplus-pharmacy-logo.png";
import pharmacyProducts from "@/assets/careplus-pharmacy-products.jpg";
import pharmacyDelivery from "@/assets/careplus-delivery-rider.jpg";
import { startCarePlusProductEnquiry } from "@/lib/careplus-botpress";

const PHARMACY_ADDRESS =
  "1, Lucky Street, opposite UBTH, Ugbowo, Lagos Road, Benin City, Edo State, Nigeria";
const OPENING_HOURS = "Monday – Sunday, 7:30 AM – 10:00 PM.";
const PHARMACY_PHONE_DISPLAY = "08189612315";
const PHARMACY_PHONE_HREF = "tel:+2348189612315";
const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PHARMACY_ADDRESS)}`;

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const services: Service[] = [
  {
    icon: Pill,
    title: "Medications",
    description: "Medicines and everyday medication needs.",
    action: "Browse Medicines",
    message: "I would like to browse medicines. Please show me the available medicine categories.",
  },
  {
    icon: Baby,
    title: "Baby Products",
    description: "Essential products for babies and young children.",
    action: "Explore Baby Products",
    message: "I would like to browse baby products. Please show me the available baby product categories.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare Products",
    description: "Everyday health and personal healthcare essentials.",
    action: "Browse Health Products",
    message: "I would like to browse healthcare products. Please show me the available healthcare product categories.",
  },
  {
    icon: Package,
    title: "Pharmacy Products",
    description: "Other available pharmacy and wellness essentials.",
    action: "Explore Products",
    message: "I would like to explore pharmacy products and health essentials. Please show me the available categories.",
  },
  {
    icon: MessageCircle,
    title: "Pharmacy Services",
    description: "Learn more about CarePlus Pharmacy services.",
    action: "View Services",
    message: "I would like to know more about the services offered at CarePlus Pharmacy. Please show me the available services.",
  },
];

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  action: string;
  message: string;
};

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("has-reveal-observer");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" },
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("has-reveal-observer");
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <div className="careplus-root">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <div className="page-container site-header__inner">
          <a
            className="brand-lockup"
            href="#home"
            aria-label="CarePlus Pharmacy home"
            onClick={() => setMenuOpen(false)}
          >
            <img
              className="brand-logo-image"
              src={pharmacyLogo}
              alt="CarePlus Pharmacy logo"
              width="1156"
              height="367"
            />
          </a>

          <nav
            id="primary-navigation"
            className={`site-navigation${menuOpen ? " is-open" : ""}`}
            aria-label="Main navigation"
          >
            {navigationLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            <EnquiryButton className="care-button--compact">
              Enquire <ArrowUpRight aria-hidden="true" />
            </EnquiryButton>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-menu-toggle"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="hero-section hero-section--immersive" id="home" aria-labelledby="hero-title">
          <img
            className="hero-background-image"
            src={pharmacyExterior}
            alt=""
            aria-hidden="true"
            width="762"
            height="506"
            fetchPriority="high"
          />
          <div className="hero-image-overlay" aria-hidden="true" />
          <div className="page-container hero-grid">
            <div className="hero-copy" data-reveal>
              <p className="eyebrow">
                <span className="eyebrow__line" aria-hidden="true" />
                Community pharmacy · Benin City
              </p>
              <h1 id="hero-title">
                Your Health.
                <br />
                <span>Our Priority.</span>
              </h1>
              <p className="hero-lede">
                Your trusted community pharmacy for medications, baby products and everyday
                healthcare needs.
              </p>
              <div className="hero-actions">
                <EnquiryButton className="care-button--large">
                  Enquire Now <ArrowUpRight aria-hidden="true" />
                </EnquiryButton>
                <a className="text-link" href="#services">
                  Explore Services <ArrowRight aria-hidden="true" />
                </a>
              </div>
              <div className="hero-reassurance">
                <ShieldCheck aria-hidden="true" />
                <span>Everyday care, close to home</span>
              </div>
            </div>
            <div className="hero-location-pill" data-reveal>
              <MapPin aria-hidden="true" />
              <span>Serving the Benin City community</span>
            </div>
          </div>
        </section>

        <section className="about-section section-space" id="about" aria-labelledby="about-title">
          <div className="page-container about-grid">
            <figure className="about-photo reveal--image" data-reveal>
              <img
                src={pharmacistConsultation}
                alt="A CarePlus pharmacist consulting with a customer in the pharmacy"
                width="762"
                height="506"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="about-photo__caption">
                <span className="about-photo__icon" aria-hidden="true">
                  <HeartPulse />
                </span>
                <span>Here for your everyday health needs</span>
              </figcaption>
            </figure>

            <div className="about-copy" data-reveal>
              <p className="eyebrow">
                <span className="eyebrow__line" aria-hidden="true" />A little closer to care
              </p>
              <h2 id="about-title">Your Community Pharmacy, Here for You.</h2>
              <p>
                At CarePlus Pharmacy, we are committed to helping our community access medications,
                healthcare products and everyday pharmacy essentials. We aim to make it easier for
                customers to get information and make enquiries about the products and services they
                need.
              </p>
              <a className="text-link" href="#contact">
                Find CarePlus <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section
          className="services-section section-space"
          id="services"
          aria-labelledby="services-title"
        >
          <div className="page-container">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow">
                  <span className="eyebrow__line" aria-hidden="true" />
                  Here when you need us
                </p>
                <h2 id="services-title">What We Offer</h2>
              </div>
              <p>
                From everyday essentials to helpful product enquiries, our pharmacy is here for the
                community.
              </p>
            </div>

            <div className="service-grid">
              {services.map((service) => (
                <ServiceCard key={service.title} service={service} />
              ))}
            </div>
          </div>
        </section>

        <section className="enquiry-section" aria-labelledby="enquiry-title">
          <div className="page-container enquiry-inner" data-reveal>
            <div className="enquiry-mark" aria-hidden="true">
              <Pill />
            </div>
            <div className="enquiry-copy">
              <p className="eyebrow eyebrow--light">Here to help</p>
              <h2 id="enquiry-title">Looking for a Specific Product?</h2>
              <p>
                Let us help you check whether the product you need is available. Send us an enquiry
                and our team can assist you.
              </p>
            </div>
            <figure className="enquiry-photo reveal--image" data-reveal>
              <img
                src={pharmacyProducts}
                alt="A CarePlus staff member selecting a product from the pharmacy shelves"
                width="762"
                height="506"
                loading="lazy"
                decoding="async"
              />
            </figure>
            <EnquiryButton
              className="care-button--light care-button--large"
              message="I would like to explore pharmacy products and health essentials. Please show me the available categories."
            >
              Explore Products <ArrowUpRight aria-hidden="true" />
            </EnquiryButton>
          </div>
        </section>

        <section className="delivery-section section-space" aria-labelledby="delivery-title">
          <div className="page-container delivery-inner">
            <figure className="delivery-photo reveal--image" data-reveal>
              <img
                src={pharmacyDelivery}
                alt="A CarePlus Pharmacy delivery rider holding a branded package beside his motorcycle"
                width="762"
                height="506"
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div className="delivery-copy" data-reveal>
              <p className="eyebrow">
                <span className="eyebrow__line" aria-hidden="true" />
                Delivery enquiries
              </p>
              <h2 id="delivery-title">Need delivery information?</h2>
              <p>
                We offer delivery services across Benin City. Contact CarePlus Pharmacy to enquire
                about product availability and delivery arrangements.
              </p>
            </div>
            <button
              className="text-link delivery-link"
              type="button"
              onClick={() =>
                startCarePlusProductEnquiry(
                  "I would like to know more about CarePlus Pharmacy's delivery service.",
                )
              }
              data-reveal
            >
              Ask About Delivery <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </section>

        <section
          className="contact-section section-space"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="page-container contact-grid">
            <div className="contact-copy" data-reveal>
              <p className="eyebrow">
                <span className="eyebrow__line" aria-hidden="true" />
                Come say hello
              </p>
              <h2 id="contact-title">Find CarePlus Pharmacy.</h2>
              <p className="contact-intro">
                We’re here to help with product availability and general pharmacy enquiries.
              </p>
              <dl className="contact-list">
                <div>
                  <dt>
                    <MapPin aria-hidden="true" /> Location
                  </dt>
                  <dd>{PHARMACY_ADDRESS}</dd>
                </div>
                <div>
                  <dt>
                    <Phone aria-hidden="true" /> Contact
                  </dt>
                  <dd>
                    <a className="contact-phone" href={PHARMACY_PHONE_HREF}>
                      {PHARMACY_PHONE_DISPLAY}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>
                    <Clock3 aria-hidden="true" /> Opening hours
                  </dt>
                  <dd>{OPENING_HOURS}</dd>
                </div>
              </dl>
              <EnquiryButton
                className="care-button--large"
                message="I would like to know more about the services offered at CarePlus Pharmacy. Please show me the available services."
              >
                View Services <ArrowUpRight aria-hidden="true" />
              </EnquiryButton>
            </div>

            <a
              className="directions-card care-lift"
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
            >
              <span className="directions-card__art" aria-hidden="true">
                <span className="directions-card__ring directions-card__ring--one" />
                <span className="directions-card__ring directions-card__ring--two" />
                <MapPin />
              </span>
              <span className="directions-card__label">Visit us in Benin City</span>
              <strong>{PHARMACY_ADDRESS}</strong>
              <span className="directions-card__action">
                Get directions <ArrowUpRight aria-hidden="true" />
              </span>
            </a>
          </div>
        </section>

      </main>

      <footer className="site-footer">
        <div className="page-container footer-main">
          <div className="footer-brand">
            <a className="brand-lockup brand-lockup--footer" href="#home">
              <img
                className="brand-logo-image"
                src={pharmacyLogo}
                alt="CarePlus Pharmacy logo"
                width="1156"
                height="367"
              />
            </a>
            <p>Everyday care, close to home.</p>
          </div>

          <div className="footer-center">
            <div className="footer-notebook" aria-label="Thanks for stopping by.">
              <span className="notebook-clip" aria-hidden="true" />
              <span className="notebook-message">Thanks for stopping by.</span>
              <span className="notebook-pencil" aria-hidden="true">
                <span className="notebook-pencil__eraser" />
                <span className="notebook-pencil__body" />
                <span className="notebook-pencil__tip" />
              </span>
            </div>

            <div className="footer-socials" aria-label="Social media">
              <button type="button" className="footer-social-button" aria-label="WhatsApp profile link not configured" title="WhatsApp profile link not configured" disabled>
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L4 20l1.2-4a8.2 8.2 0 1 1 15-4.3Z" />
                  <path d="M9.1 8.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4-.1.6.5.9 1.2 1.5 2.1 2 .2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.5.7c.2.1.4.3.3.6-.1.5-.3 1-.8 1.3-.4.3-.9.4-1.4.3-1.5-.3-3.1-1.2-4.4-2.5-1.1-1.1-1.8-2.3-2-3.4-.1-.5 0-1 .3-1.4l.8-.9Z" />
                </svg>
              </button>
              <button type="button" className="footer-social-button" aria-label="Facebook profile link not configured" title="Facebook profile link not configured" disabled>
                <Facebook aria-hidden="true" />
              </button>
              <button type="button" className="footer-social-button" aria-label="Instagram profile link not configured" title="Instagram profile link not configured" disabled>
                <Instagram aria-hidden="true" />
              </button>
            </div>

            <nav className="footer-navigation" aria-label="Footer navigation">
              {navigationLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
        <div className="page-container footer-bottom">
          <span>© 2026 CarePlus Pharmacy. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}

function EnquiryButton({
  children,
  className = "",
  message,
}: {
  children: ReactNode;
  className?: string;
  message?: string;
}) {
  return (
    <Button
      className={`care-button ${className}`}
      onClick={() => startCarePlusProductEnquiry(message)}
    >
      {children}
    </Button>
  );
}

function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <button
      type="button"
      className={`service-card service-card--${service.title.toLowerCase().replaceAll(" ", "-")} care-lift`}
      onClick={() => startCarePlusProductEnquiry(service.message)}
      data-reveal
    >
      <span className="service-card__visual" aria-hidden="true">
        <span className="service-card__icon">
          <Icon />
        </span>
      </span>
      <span className="service-card__copy">
        <strong>{service.title}</strong>
        <span>{service.description}</span>
      </span>
      <span className="service-card__action">
        {service.action} <ArrowUpRight aria-hidden="true" />
      </span>
    </button>
  );
}
