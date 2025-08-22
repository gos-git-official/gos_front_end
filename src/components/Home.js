import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/global.css";
import "../styles/home.css";

export default function Home() {
  const navigate = useNavigate();

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    alert(
      `Thanks, ${form.get("name") || "Friend"}! We\n` +
        `will reach you at ${form.get("email") || "your email"}.\n` +
        `Message: ${form.get("message") || "(none)"}`
    );
    e.currentTarget.reset();
  };

  return (
    <div className="gos-home">
      {/* HERO */}
      <section className="hero container" id="home">
        <div className="hero-grid">
          <div>
            <h1>
              Welcome to
              <br />
              GlobalOne Services
            </h1>
            <p>
              GlobalOne Services is a hub with the largest learning technologies
              community on your side. Join today and get access to thousands of
              live and on-demand learning resources with Internships in place
              and in addition with Job opportunities — all designed to help you
              take your professional development further.
            </p>
            <div className="cta">
              <button
                className="btn primary"
                onClick={() => navigate("/careers")}
              >
                Jobs
              </button>
              <button
                className="btn primary"
                onClick={() => navigate("/internships")}
              >
                Internships
              </button>
              <button
                className="btn primary"
                onClick={() => navigate("/courses")}
              >
                Courses
              </button>
            </div>
          </div>
          <div className="hero-logo">
            <img
              src="/assets/hero-logo-placeholder.png"
              alt="G1 Logo"
              style={{ height: 150 }}
            />
          </div>
        </div>
      </section>

      {/* MISSION / VISION / VALUES */}
      <section className="mv container" id="about">
        <div className="mv-grid">
          <div className="mv-card">
            <div className="badge" style={{ background: "#e6f0ff" }}>
              <img src="/assets/icon-mission.svg" alt="Mission" />
            </div>
            <div>
              <h4>Our Mission</h4>
              <p>
                To empower students and professionals by bridging the gap
                between education and industry through impactful training and
                skill development.
              </p>
            </div>
          </div>
          <div className="mv-card">
            <div className="badge" style={{ background: "#fff2e9" }}>
              <img src="/assets/icon-vision.svg" alt="Vision" />
            </div>
            <div>
              <h4>Our Vision</h4>
              <p>
                To be the only platform which acts as one stop solution for a
                student to become an Employee.
              </p>
            </div>
          </div>
          <div className="mv-card">
            <div className="badge" style={{ background: "#eafff3" }}>
              <img src="/assets/icon-values.svg" alt="Values" />
            </div>
            <div>
              <h4>Core Values</h4>
              <p>
                Transparency, Passion, Quality, Continuous Learning and
                Accountability.
              </p>
            </div>
          </div>
          <div className="mv-card">
            <div className="badge" style={{ background: "#e6f0ff" }}>
              <img src="/assets/icon-expertise.svg" alt="Expertise" />
            </div>
            <div>
              <h4>Area of Expertise</h4>
              <p>
                Upskilling students with skilled professionals. Expertise in IT,
                Non-IT, Pharmacy, Manufacturing, Construction, Management and
                Creative fields.
              </p>
            </div>
          </div>
          <div className="mv-right">
            <div className="oval">
              <img
                src="/assets/about-oval-placeholder.png"
                alt="About visual"
              />
            </div>
          </div>
        </div>
      </section>

      {/* OUR SERVICES */}
      <section className="container" id="services">
        <h2 className="section-title">Our Services</h2>
        <p className="section-sub">
          GlobalOne Services offers a wide range of training solutions to bridge
          the gap between education and industry. We provide skill development
          programs, Campus Recruitment Training (CRT), and internship
          opportunities to help students excel in their careers. Additionally,
          our corporate training and online learning programs ensure continuous
          upskilling for both individuals and organizations, fostering growth
          and success in a competitive world.
        </p>
        <div className="cards">
          {[
            {
              t: "Jobs",
              desc: "Find your Jobs here…",
              icon: "/assets/ico-jobs.svg",
            },
            {
              t: "Internship",
              desc: "Be a Trainee at your desired organization, Click to Know More…",
              icon: "/assets/ico-intern.svg",
            },
            {
              t: "Courses",
              desc: "Pick your Course, Check Out the List…",
              icon: "/assets/ico-course.svg",
            },
          ].map((c, i) => {
            const path =
              i === 0 ? "/careers" : i === 1 ? "/internships" : "/courses";
            return (
              <div
                className="card"
                key={i}
                style={{ position: "relative" }}
                id={i === 0 ? "jobs" : i === 1 ? "internships" : "courses"}
                onClick={() => navigate(path)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter") navigate(path);
                }}
              >
                <div className="badge" style={{ background: "#eaf2ff" }}>
                  <img src={c.icon} alt="" />
                </div>
                <h5>{c.t}</h5>
                <p>{c.desc}</p>
                <div style={{ position: "absolute", right: 18, bottom: 18 }}>
                  <a
                    href={path}
                    className="action"
                    aria-label="go"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(path);
                    }}
                  >
                    ➜
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* DIFFERENTIATORS */}
      <section className="container" style={{ padding: "70px 0" }}>
        <h2 className="section-title">How we are different from others</h2>
        <p className="section-sub">
          We are built with a uniqueness in the regular
        </p>
        <div className="grid-6">
          {[
            {
              t: "Internship Management Software",
              d: "We are here with IMS with extended functionalities beyond the expectations.",
            },
            {
              t: "Experienced Trainers",
              d: "Every Trainer at GlobalOne Services holds real time experience in the respective Industry.",
            },
            {
              t: "12/7 CS",
              d: "Support 12 hours a day, 7 days a week with immediate resolution.",
            },
            {
              t: "Personality Development",
              d: "We help the student in developing the overall personality.",
            },
            {
              t: "Internships Oriented Training",
              d: "Courses designed per client requirements to become an employee.",
            },
            {
              t: "Placement Assistance",
              d: "We strive to see every candidate as an employee and fill the gaps.",
            },
          ].map((x, idx) => (
            <div className="diff" key={idx}>
              <div className="badge" style={{ background: "#f4f7ff" }}>
                <img src="/assets/icon-generic.svg" alt="" />
              </div>
              <div>
                <h6>{x.t}</h6>
                <p>{x.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="container process" id="advanced">
        <h2 className="section-title">
          Working with GlobalOne Services is Simple and Effective
        </h2>
        <p className="section-sub">
          Become Employable and work with your Dream Company in just three steps
        </p>
        <div className="steps">
          {[
            {
              t: "Register at GlobalOne Services",
              d: "One click Registration.",
            },
            {
              t: "Get Trained",
              d: "Choose Right Course designed to be an Intern",
            },
            {
              t: "Work as an Intern",
              d: "Get exposure of Industry and become skilled",
            },
            { t: "Get a Job", d: "Working with your Dream Company" },
          ].map((s, idx) => (
            <div className="step" key={idx}>
              <div className="badge">
                <img src="/assets/step-icon.svg" alt="" />
              </div>
              <h6 style={{ margin: "10px 0", fontSize: 16 }}>{s.t}</h6>
              <p style={{ margin: 0, color: "#6b7280" }}>{s.d}</p>
              {idx < 3 && <div className="dash" />}
            </div>
          ))}
        </div>
      </section>

      {/* COURSES */}
      <section className="container" id="courses">
        <h2 className="section-title">Our Courses</h2>
        <div className="trio">
          {[
            {
              img: "/assets/course1.jpg",
              title: "TALLY & GST",
              d1: "Duration(Days): 90",
              d2: "Provider Name: GlobalOne Services",
              d3: "Number Of Slots: 400",
            },
            {
              img: "/assets/course2.jpg",
              title: "Digital Marketing",
              d1: "Duration(Days): 90",
              d2: "Provider Name: GlobalOne Services",
              d3: "Number Of Slots: 500",
            },
            {
              img: "/assets/course3.jpg",
              title: "Web Development",
              d1: "Duration(Days): 90",
              d2: "Provider Name: GlobalOne Services",
              d3: "Number Of Slots: 600",
            },
          ].map((c, idx) => (
            <div className="course-card" key={idx}>
              <img src={c.img} alt="" />
              <div className="course-meta">
                <h5>{c.title}</h5>
                <div className="kpi">{c.d1}</div>
                <div className="kpi">{c.d2}</div>
                <div className="kpi">{c.d3}</div>
                <button
                  className="btn blue"
                  style={{ marginTop: 10 }}
                  onClick={() => navigate("/courses")}
                >
                  Check Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INTERNSHIPS */}
      <section className="container" id="internships-section">
        <h2 className="section-title">Our Internships</h2>
        <div className="trio">
          <div className="course-card">
            <img src="/assets/intern1.jpg" alt="Jr Software Developer" />
            <div className="course-meta">
              <h5>Jr Software Developer</h5>
              <div className="kpi">Duration(Days): 90</div>
              <div className="kpi">Provider Name: GlobalOne Services</div>
              <div className="kpi">Number Of Slots: 30</div>
              <button
                className="btn blue"
                style={{ marginTop: 10 }}
                onClick={() => navigate("/internships")}
              >
                Check Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PLACEMENTS */}
      <section className="container" id="careers">
        <h2 className="section-title">Our Placements</h2>
        <div className="trio">
          <div className="course-card">
            <img src="/assets/placement1.jpg" alt="Software Developer" />
            <div className="course-meta">
              <h5>Software Developer</h5>
              <div className="kpi">Last Date To Apply: 2025-01-31</div>
              <div className="kpi">Provider Name: GlobalOne Services</div>
              <div className="kpi">Number Of Slots: 10</div>
              <button
                className="btn blue"
                style={{ marginTop: 10 }}
                onClick={() => navigate("/careers")}
              >
                Check Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="container" style={{ padding: "30px 0 60px" }}>
        <h2 className="section-title">Our Clients</h2>
        <div className="clients">
          {new Array(6).fill(0).map((_, i) => (
            <img
              key={i}
              src={`/assets/client-${i + 1}.png`}
              alt={`Client ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="container contact" id="contact">
        <div className="contact-grid">
          <form onSubmit={onSubmit}>
            <h3
              style={{
                marginTop: 0,
                marginBottom: 12,
                fontSize: 24,
                fontWeight: 800,
              }}
            >
              Ready to get started?
            </h3>
            <input name="name" className="input" placeholder="Enter name" />
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Enter email"
            />
            <textarea
              name="message"
              className="input textarea"
              placeholder="Message"
            />
            <button
              className="btn primary"
              type="submit"
              style={{ marginTop: 10 }}
            >
              Send Message
            </button>
          </form>
          <div>
            <h2 style={{ marginTop: 0, fontSize: 34 }}>
              Confused of multiple career Paths?
            </h2>
            <p className="section-sub" style={{ textAlign: "left", margin: 0 }}>
              Look at our categorized set of courses and the path designed for
              your career.
            </p>
            <button
              className="btn outline"
              style={{ marginTop: 16 }}
              onClick={() =>
                window.open(
                  "https://maps.google.com/?q=Ameerpet Hyderabad",
                  "_blank"
                )
              }
            >
              Get Directions ➜
            </button>
            <div style={{ marginTop: 26 }}>
              <h4>Our Headquarters</h4>
              <p>
                GlobalOne Services 7-1-58,404 B, 4th floor, Surekha Chambers,
                Ameerpet, Hyderabad, Telangana-500016
              </p>
              <p>
                Phone: +91 9441166702
                <br />
                Email: sunil@GlobalOneservices.co.in
              </p>
            </div>
          </div>
        </div>
        <div style={{ marginTop: 24 }}>
          <iframe
            title="map"
            className="map"
            src="https://www.google.com/maps?q=Ameerpet%20Hyderabad&output=embed"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>
    </div>
  );
}
