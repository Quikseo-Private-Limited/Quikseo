
import { useState } from "react";
import { Rocket, ArrowRight, CheckCircle2 } from "lucide-react";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  website: string;
}

const FinalCTA = () => {
  // Form state
  const [contactForm, setContactForm] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    website: "",
  });

  const [formMessage, setFormMessage] = useState("");

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setContactForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleContactSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const message = `Name: ${contactForm.name}
Email: ${contactForm.email}
Phone: ${contactForm.phone}
Website: ${contactForm.website}`;

    const mailtoLink = `mailto:info@example.com?subject=${encodeURIComponent(
      "Growth Strategy Request"
    )}&body=${encodeURIComponent(message)}`;

    window.location.href = mailtoLink;

    setFormMessage("Your email application is opening.");
  };

  const highlights = [
    "Award-Winning Agency",
    "Performance-Driven Experts",
    "ROI-Focused Growth Strategies",
    "15+ Years Experience",
    "1600+ Happy Clients",
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#160d31] via-[#35105f] to-purple-700 px-5 py-20 text-white md:py-28">

      {/* Background Effects */}
      <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-pink-500/20 blur-[100px]" />
      <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-purple-300/20 blur-[100px]" />

      <div className="relative mx-auto max-w-5xl text-center">

        {/* Heading Badge */}
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-purple-100">
          <Rocket size={17} />
          Let's Build Your Growth Strategy
        </span>

        {/* Main Heading */}
        <h2 className="mt-7 text-3xl font-black leading-tight md:text-5xl lg:text-6xl">
          Ready to turn search attention into{" "}
          <span className="text-pink-300">
            Sustainable Growth?
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl leading-8 text-purple-100/80">
          Pair SEO, paid media and better web experiences to attract
          qualified prospects and build demand you can measure.
        </p>

        {/* Contact Form */}
        <form
          onSubmit={handleContactSubmit}
          className="mx-auto mt-10 grid max-w-4xl gap-4 rounded-2xl bg-white p-5 text-left shadow-2xl sm:grid-cols-2"
        >
          <input
            type="text"
            name="name"
            required
            placeholder="Your Name"
            value={contactForm.name}
            onChange={handleChange}
            className="rounded-xl border border-slate-200 px-5 py-4 text-sm text-slate-900 outline-none transition focus:border-purple-500"
          />

          <input
            type="email"
            name="email"
            required
            placeholder="Business Email"
            value={contactForm.email}
            onChange={handleChange}
            className="rounded-xl border border-slate-200 px-5 py-4 text-sm text-slate-900 outline-none transition focus:border-purple-500"
          />

          <input
            type="tel"
            name="phone"
            required
            placeholder="Phone Number"
            value={contactForm.phone}
            onChange={handleChange}
            className="rounded-xl border border-slate-200 px-5 py-4 text-sm text-slate-900 outline-none transition focus:border-purple-500"
          />

          <input
            type="text"
            name="website"
            placeholder="Website (Optional)"
            value={contactForm.website}
            onChange={handleChange}
            className="rounded-xl border border-slate-200 px-5 py-4 text-sm text-slate-900 outline-none transition focus:border-purple-500"
          />

          <button
            type="submit"
            className="flex items-center justify-center gap-3 rounded-xl bg-purple-600 px-6 py-4 font-bold text-white transition hover:bg-purple-700 sm:col-span-2"
          >
            Plan My Growth Strategy
            <ArrowRight size={19} />
          </button>

          {formMessage && (
            <p className="text-center text-sm text-green-600 sm:col-span-2">
              {formMessage}
            </p>
          )}
        </form>

        {/* Trust Highlights */}
        <div className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-4 text-xs font-semibold text-purple-100">
          {highlights.map((item) => (
            <span key={item} className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-pink-300" />
              {item}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FinalCTA;
