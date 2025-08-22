import React, { useState } from "react";

// Fully self-contained About page (no nav/footer),
// uses ONLY internal CSS via the styles object.
// Copy–paste into a React file and import where needed.

const styles = {
  page: {
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
    color: "#111827",
    background: "#ffffff",
  },

  // Top hero with gradient background
  hero: {
    background: "linear-gradient(90deg, #38bdf8 0%, #ffffff 50%, #fb923c 100%)",
    padding: "48px 24px",
    textAlign: "center",
  },
  heroTitleWrap: {
    display: "inline-block",
    background: "rgba(255,255,255,0.35)",
    backdropFilter: "blur(2px)",
    borderRadius: 16,
    padding: "8px 18px",
  },
  heroTitle: {
    margin: 0,
    fontSize: 36,
    fontWeight: 800,
    letterSpacing: 0.2,
  },
  breadcrumb: {
    marginTop: 12,
    color: "#374151",
    fontSize: 14,
  },

  // Main container
  container: {
    maxWidth: 1200,
    margin: "0 auto",
    padding: 24,
  },

  // Two-column intro row
  introRow: {
    display: "flex",
    gap: 24,
    alignItems: "stretch",
    flexWrap: "wrap",
  },
  leftCol: {
    flex: "1 1 420px",
    minWidth: 320,
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  rightCol: {
    flex: "1 1 420px",
    minWidth: 320,
    background: "#ffffff",
    borderRadius: 16,
    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
    padding: 24,
  },

  // Card for Mission/Vision/Uniqueness
  card: {
    background: "#ffffff",
    borderRadius: 16,
    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
    padding: 24,
  },
  cardHeader: { display: "flex", alignItems: "center", gap: 12, marginBottom: 10 },
  cardIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 22,
    background: "#eef2ff",
  },
  h2: { margin: 0, fontSize: 18, fontWeight: 800 },
  p: { margin: 0, lineHeight: 1.65, color: "#374151" },

  // Right panel title & bullets
  panelTitle: { fontSize: 28, fontWeight: 800, margin: 0, lineHeight: 1.2 },
  panelLead: { marginTop: 10, lineHeight: 1.65, color: "#374151" },
  bullets: { marginTop: 14, paddingLeft: 0, listStyle: "none" },
  bullet: { display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 8 },
  bulletDot: { marginTop: 5 },

  // Tabs
  tabs: { display: "flex", gap: 24, borderBottom: "1px solid #e5e7eb", marginTop: 36 },
  tab: (active) => ({
    padding: "8px 2px",
    cursor: "pointer",
    fontWeight: 700,
    color: active ? "#ef4444" : "#6b7280",
    borderBottom: active ? "2px solid #ef4444" : "2px solid transparent",
  }),
  tabPanel: { paddingTop: 16 },

  // 2-column content in tabs where needed
  twoCol: { display: "flex", gap: 24, flexWrap: "wrap" },
  col: { flex: "1 1 420px", minWidth: 320 },

  // Timeline graphic container
  timelineGraphic: {
    background: "#0f172a",
    color: "#e2e8f0",
    borderRadius: 18,
    padding: 24,
    minHeight: 240,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08)",
    position: "relative",
    overflow: "hidden",
  },
  timelineImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: 12,
  },
  timelinePlaceholder: {
    fontSize: 18,
    fontWeight: 600,
    opacity: 0.8,
  },

  // Feature/service tiles
  grid3: { display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" },
  tile: {
    background: "#ffffff",
    borderRadius: 16,
    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
    padding: 20,
  },
  tileTitle: { fontWeight: 800, margin: 0, marginBottom: 6 },
  tileText: { margin: 0, color: "#374151", lineHeight: 1.6 },

  // Clients section with scrolling
  clientsWrap: { 
    marginTop: 36, 
    textAlign: "center",
    overflow: "hidden",
  },
  clientsTitle: { fontSize: 28, fontWeight: 800, marginBottom: 24 },
  
  // Scrolling container
  scrollContainer: {
    overflow: "hidden",
    whiteSpace: "nowrap",
    position: "relative",
    background: "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 5%, rgba(255,255,255,1) 95%, rgba(255,255,255,0) 100%)",
  },
  scrollTrack: {
    display: "inline-flex",
    animation: "scroll 20s linear infinite",
    gap: 32,
    paddingLeft: "100%",
  },
  
  // Logo styling
  logoBox: {
    border: "1px solid #e5e7eb",
    borderRadius: 14,
    padding: "16px 24px",
    minWidth: 180,
    height: 80,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#fff",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    flexShrink: 0,
    position: "relative",
  },
  logoImage: {
    maxWidth: "100%",
    maxHeight: "100%",
    objectFit: "contain",
  },
  logoPlaceholder: {
    fontSize: 14,
    fontWeight: 700,
    color: "#374151",
  },
};

// CSS for the scrolling animation
const scrollingStyles = `
@keyframes scroll {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-100%);
  }
}
`;

function About() {
  const [tab, setTab] = useState("History");

  // Client logos data with placeholder image sources
  const clientLogos = [
    { src: "/images/logos/wipro-logo.png" },
    { src: "/images/logos/genpact-logo.png" },
    { src: "/images/logos/hetero-logo.png" },
    { src: "/images/logos/bharat-biotech-logo.png" },
    { src: "/images/logos/tata-motors-logo.png" },
    { src: "/images/logos/kia-motors-logo.png" },
  ];

  // Duplicate the logos for seamless scrolling
  const duplicatedLogos = [...clientLogos, ...clientLogos];

  return (
    <>
      <style>{scrollingStyles}</style>
      <div style={styles.page}>
        {/* HERO */}
        <section style={styles.hero}>
          <div style={styles.heroTitleWrap}>
            <h1 style={styles.heroTitle}>About Us</h1>
          </div>
          <div style={styles.breadcrumb}>Home &gt; About Us</div>
        </section>

        <main style={styles.container}>
          {/* INTRO ROW */}
          <div style={styles.introRow}>
            {/* LEFT: Mission / Vision / Uniqueness */}
            <div style={styles.leftCol}>
              <article style={styles.card}>
                <div style={styles.cardHeader}>
                  <div style={styles.cardIcon}>🏆</div>
                  <h2 style={styles.h2}>Our Mission</h2>
                </div>
                <p style={styles.p}>
                  our mission is to empower students with cutting-edge technological skills and
                  knowledge, preparing them for success in the ever-evolving global job market.
                  We strive to deliver top-tier training that bridges the gap between academic
                  learning and industry demands, fostering innovation, employability, and
                  excellence in every student we train.
                </p>
              </article>

              <article style={styles.card}>
                <div style={styles.cardHeader}>
                  <div style={styles.cardIcon}>📚</div>
                  <h2 style={styles.h2}>Our Vision</h2>
                </div>
                <p style={styles.p}>
                  We envision a future where every individual has access to the education and
                  support they need to pursue their dream careers
                </p>
              </article>

              <article style={styles.card}>
                <div style={styles.cardHeader}>
                  <div style={styles.cardIcon}>🧭</div>
                  <h2 style={styles.h2}>Our Uniqueness</h2>
                </div>
                <p style={styles.p}>
                  We are expertise in upskilling the students with a skilled professional, and our
                  Human Resource team holds expertise in all the core values of the organization at
                  work. We are a team build with the sound knowledge in Industries of IT, Non IT,
                  Pharmacy, Manufacturing, Constructions, Management and Creative fields.
                </p>
              </article>
            </div>

            {/* RIGHT: About + bullets */}
            <aside style={styles.rightCol}>
              <h2 style={styles.panelTitle}>GlobalOneServices: A Bridge from Institute to Industry</h2>
              <p style={styles.panelLead}>
                GlobalOneServices is the only platform where you can make learn, be an Intern and
                Become an Employee.
              </p>
              <ul style={styles.bullets}>
                <li style={styles.bullet}><span style={styles.bulletDot}>▸</span> Courses at very Low Price</li>
                <li style={styles.bullet}><span style={styles.bulletDot}>▸</span> Recordings of every session</li>
                <li style={styles.bullet}><span style={styles.bulletDot}>▸</span> Doubt Clearance during sesion and post session</li>
                <li style={styles.bullet}><span style={styles.bulletDot}>▸</span> 12/7 Technical, Theoritical and Conceptual Support</li>
                <li style={styles.bullet}><span style={styles.bulletDot}>▸</span> Personality Development</li>
                <li style={styles.bullet}><span style={styles.bulletDot}>▸</span> Internship Application</li>
                <li style={styles.bullet}><span style={styles.bulletDot}>▸</span> Job Application</li>
              </ul>
            </aside>
          </div>

          {/* TABS */}
          <nav style={styles.tabs} aria-label="About sections tabs">
            {["History", "Features", "Services"].map((t) => (
              <div key={t} style={styles.tab(tab === t)} onClick={() => setTab(t)}>
                {t}
              </div>
            ))}
          </nav>

          {/* TAB PANELS */}
          <section style={styles.tabPanel}>
            {tab === "History" && (
              <div style={styles.twoCol}>
                <div style={styles.col}>
                  <ul style={{ paddingLeft: 0, listStyle: "none", margin: 0 }}>
                    <li style={{ marginBottom: 14 }}>
                      <strong>2016:</strong> GlobalOne Services was established as a small yet
                      dedicated training provider, with a mission to empower students with the
                      skills needed to succeed.
                    </li>
                    <li style={{ marginBottom: 14 }}>
                      <strong>2018:</strong> We partnered with APSSDC (Andhra Pradesh State Skill
                      Development Corporation) to deliver impactful trainings and online classes,
                      broadening our reach and contributing to student development across the state.
                    </li>
                    <li style={{ marginBottom: 14 }}>
                      <strong>2020:</strong> Expanded our operations by collaborating with various
                      prestigious colleges in Telangana, providing Campus Recruitment Training (CRT)
                      programs aimed at enhancing students' employability skills and preparing them
                      for the competitive job market.
                    </li>
                    <li>
                      <strong>2022:</strong> Formed a key partnership with APSCHE (Andhra Pradesh
                      State Council of Higher Education) to offer internships and specialized
                      training programs to students from multiple colleges in Andhra Pradesh,
                      further bridging the gap between academic learning and industry requirements.
                      GlobalOneServices
                    </li>
                  </ul>
                </div>
                <div style={styles.col}>
                  <div style={styles.timelineGraphic}>
                    <img 
                      src="/images/timeline-graphic.png" 
                      alt="GlobalOneServices Timeline"
                      style={styles.timelineImage}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                      }}
                    />
                    <div style={{...styles.timelinePlaceholder, display: 'none'}}>
                      Timeline Graphic
                    </div>
                  </div>
                </div>
              </div>
            )}

            {tab === "Features" && (
              <div style={styles.grid3}>
                <div style={styles.tile}>
                  <h4 style={styles.tileTitle}>Internship Management Software</h4>
                  <p style={styles.tileText}>
                    We are here with IMS with extended functionalities beyond the expectations.
                  </p>
                </div>
                <div style={styles.tile}>
                  <h4 style={styles.tileTitle}>Experienced Trainers</h4>
                  <p style={styles.tileText}>
                    Every Trainer at GlobalOneServices holds real time experience in the respective
                    Industry.
                  </p>
                </div>
                <div style={styles.tile}>
                  <h4 style={styles.tileTitle}>12/7 CS</h4>
                  <p style={styles.tileText}>
                    A customer service strategy that involves providing support 12 hours a day, and 7
                    days a week with immediate resolution
                  </p>
                </div>
                <div style={styles.tile}>
                  <h4 style={styles.tileTitle}>Personality Development</h4>
                  <p style={styles.tileText}>
                    Not just the course GlobalOneServices will also help the student in developing the
                    overall personality
                  </p>
                </div>
                <div style={styles.tile}>
                  <h4 style={styles.tileTitle}>Internships Oriented Training</h4>
                  <p style={styles.tileText}>
                    Most of our courses are designed based on the requirements of our clients which
                    helps the students become a Trainee followed to be an Employee
                  </p>
                </div>
                <div style={styles.tile}>
                  <h4 style={styles.tileTitle}>Placement Assistance</h4>
                  <p style={styles.tileText}>
                    We strive hard to see every candidate as an employee and fill the gaps from being
                    a student to an employee
                  </p>
                </div>
              </div>
            )}

            {tab === "Services" && (
              <div style={styles.grid3}>
                <div style={styles.tile}>
                  <h4 style={styles.tileTitle}>Jobs</h4>
                  <p style={styles.tileText}>Find your Jobs here...</p>
                  <div style={{ marginTop: 8, fontWeight: 700 }}>Read more ▸</div>
                </div>
                <div style={styles.tile}>
                  <h4 style={styles.tileTitle}>Internships</h4>
                  <p style={styles.tileText}>
                    Be a Trainee at your desired organization, Click to Know More...
                  </p>
                  <div style={{ marginTop: 8, fontWeight: 700 }}>Read more ▸</div>
                </div>
                <div style={styles.tile}>
                  <h4 style={styles.tileTitle}>Courses</h4>
                  <p style={styles.tileText}>Pick your Course, Check Out the List...</p>
                  <div style={{ marginTop: 8, fontWeight: 700 }}>Read more ▸</div>
                </div>
              </div>
            )}
          </section>

          {/* SCROLLING CLIENTS */}
          <section style={styles.clientsWrap}>
            <div style={styles.clientsTitle}>Our Clients</div>
            <div style={styles.scrollContainer}>
              <div style={styles.scrollTrack}>
                {duplicatedLogos.map((logo, index) => (
                  <div key={index} style={styles.logoBox}>
                    <img 
                      src={logo.src} 
                      alt={`Client Logo ${index + 1}`}
                      style={styles.logoImage}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                      }}
                    />
                    <div style={{...styles.logoPlaceholder, display: 'none'}}>
                      Logo Placeholder
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}

export default About;