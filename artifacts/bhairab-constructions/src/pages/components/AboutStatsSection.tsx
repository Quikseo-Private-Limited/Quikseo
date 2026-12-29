
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
const  man  = "https://quikseo.in/assets/img/all-images/image-of-man.png";


const stats = [
  {
    value: "2014",
    suffix: "",
    label: "QUIKSEO LAUNCHED",
  },
  {
    value: "1600",
    suffix: "+",
    label: "PROJECTS COMPLETED",
  },
  {
    value: "4.9",
    suffix: "/5",
    label: "CLIENT REVIEWS",
  },
  {
    value: "24",
    suffix: "/7",
    label: "DEDICATED SUPPORT AVAILABLE",
  },
];

export default function AboutStatsSection() {
  return (
    <section className="about-stats-section">
      <div className="about-stats-container">
        <div className="about-stats-grid">

          {/* COUNTER AREA */}
          <div className="about-stats-counters">
            {stats.map((stat, index) => (
              <div
                className={`about-stats-counter ${
                  index === stats.length - 1 ? "last-counter" : ""
                }`}
                key={stat.label}
                data-aos="fade-left"
                data-aos-duration={800 + index * 100}
              >
                <h3>
                  <span>{stat.value}</span>
                  {stat.suffix}
                </h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>

          {/* IMAGE */}
          <div
            className="about-stats-image"
            data-aos="zoom-in"
            data-aos-duration="1000"
          >
            <img
             src={man}
              alt="About Our Digital Marketing Agency"
              loading="lazy"
            />
          </div>

          {/* CONTENT */}
          <div className="about-stats-content">
            <div className="about-stats-heading">

              <h5
                data-aos="fade-right"
                data-aos-duration="800"
              >
                Powering Brand Growth
              </h5>

              <h2 className="about-stats-title">
                Building Powerful Digital Experiences That Help Brands Grow
              </h2>

              <p
                data-aos="fade-right"
                data-aos-duration="1000"
              >
                We are a passionate team of marketers, designers, and
                developers focused on helping businesses grow through
                innovative digital strategies, creative branding, and
                performance-driven solutions.
              </p>

              <p
                data-aos="fade-right"
                data-aos-duration="1100"
              >
                From SEO and paid advertising to website design and
                development, we create customized digital experiences
                that improve visibility, engagement, and long-term
                business success.
              </p>

              <div
                className="about-stats-button-area"
                data-aos="fade-right"
                data-aos-duration="1200"
              >
                <Link href="/contact" className="about-stats-button">
                  Start Your Growth Journey
                  <span>
                    <ArrowRight size={18} />
                  </span>
                </Link>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
