import { Link } from "wouter";
import {
  Building2,
  Facebook,
  Instagram,
  Linkedin,
  MapPin,
  Mail,
  Phone,
  Youtube,
} from "lucide-react";
import logo from "../../../public/logo-new.png";


export function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-14">
          {/* Brand Section */}
          <div className="lg:col-span-3 space-y-6">
            <Link href="/" className="flex items-center gap-3">
                <img
              src={logo}
              alt="Quikseo Logo"
              className=" w-auto"
            />
            </Link>

            <p className="text-white/70 text-sm leading-relaxed">
             Quikseo builds scalable search acquisition systems that generate qualified demand, reduce paid dependency, and drive predictable growth.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-primary transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-primary transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-primary transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-primary transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Construction Services */} 
          <div className="lg:col-span-2">
            <h3 className="text-lg font-heading font-semibold mb-6 text-secondary uppercase">
              SEO
            </h3>

            <ul className="space-y-4">
              <li>
                <Link
                  href="/services/residential-construction"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  SEO for Ecommerce
                </Link>
              </li>
              <li>
                <Link
                  href="/services/commercial-construction"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  SEO for B2B
                </Link>
              </li>
              <li>
                <Link
                  href="/services/industrial-construction"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  SEO for B2C
                </Link>
              </li>
              <li>
                <Link
                  href="/services/house-construction"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  SEO for SMBs
                </Link>
              </li>
              <li>
                <Link
                  href="/services/renovation-remodeling"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  SEO for Perplexity
                </Link>
              </li>
              <li>
                <Link
                  href="/services/turnkey-construction"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  SEO for ChatGPT
                </Link>
              </li>
              <li>
                <Link
                  href="/services/turnkey-construction"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                 SEO for Gemini
                </Link>
              </li>
            </ul>
          </div>

          {/* Design Services */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-heading font-semibold mb-6 text-secondary uppercase">
              Design
            </h3>

            <ul className="space-y-4">
              <li>
                <Link
                  href="/services/architecture-design"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                 Shopify 
                </Link>
              </li>
              <li>
                <Link
                  href="/services/architecture-design"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  Magento
                </Link>
              </li>
              <li>
                <Link
                  href="/services/interior-design"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  Wordpress
                </Link>
              </li>
              <li>
                <Link
                  href="/services/3d-elevation-design"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  Ecommerce
                </Link>
              </li>
              <li>
                <Link
                  href="/services/floor-plan-design"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  CMS Website
                </Link>
              </li>
              <li>
                <Link
                  href="/services/structural-design"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  PHP
                </Link>
              </li>
              <li>
                <Link
                  href="/services/landscape-design"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  ASP. NET
                </Link>
              </li>
            </ul>
          </div>

          {/* Packages */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-heading font-semibold mb-6 text-secondary uppercase">
              Packages
            </h3>

            <ul className="space-y-4">
              <li>
                <Link
                  href="/packages/basic"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  SEO Services
                </Link>
              </li>
              <li>
                <Link
                  href="/packages/basic"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  Local SEO
                </Link>
              </li>
              <li>
                <Link
                  href="/packages/standard"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  Social Media
                </Link>
              </li>
              <li>
                <Link
                  href="/packages/premium"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  Link Building
                </Link>
              </li>
              <li>
                <Link
                  href="/packages/luxury"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  Guest Posting
                </Link>
              </li>
              <li>
                <Link
                  href="/properties"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  Website Design
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  Site Maintenance
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-lg font-heading font-semibold mb-6 text-secondary">
              Get In Touch
            </h3>

            <ul className="space-y-5">
              {/* Email */}
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <a
                  href="mailto:"
                  className="text-white/70 hover:text-secondary transition-colors text-sm break-all"
                >
                  info@quikseo.in
                </a>
              </li>

              {/* Address */}
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-white/70 text-sm leading-relaxed">
                  Quikseo,
                  <br />
                  B10, Mohan Cooperative Industrial Estate,  Badarpur, New Delhi - 110044, India
                </span>
              </li>

              {/* Phone */}
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <a
                  href="tel:+"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  +91 98765 43210
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-5">
            <p className="text-white/60 text-sm text-center lg:text-left">
              © {new Date().getFullYear()} Quikseo.
              All rights reserved.
            </p>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              <Link
                href="/cancellation-refund-policy"
                className="text-white/60 hover:text-secondary text-sm transition-colors"
              >
                Cancellation Policy
              </Link>

              <Link
                href="/privacy"
                className="text-white/60 hover:text-secondary text-sm transition-colors"
              >
                Privacy Policy
              </Link>

              <Link
                href="/terms"
                className="text-white/60 hover:text-secondary text-sm transition-colors"
              >
                Terms & Conditions
              </Link>

              <Link
                href="/sitemap"
                className="text-white/60 hover:text-secondary text-sm transition-colors"
              >
                Site Map
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
