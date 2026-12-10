import Image from "next/image";

const skills = [
  "Financial Reporting",
  "Bookkeeping",
  "Financial Statement Recording",
  "Administrative Management",
  "Record Keeping",
  "Documentation",
  "Leadership",
  "Team Coordination",
  "Content Creation",
];

export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <a href="#" className="logo">JOY<span>.</span></a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact" className="nav-button">Contact Me</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">ACCOUNTANCY • FINANCE • LEADERSHIP</p>
          <h1>Oyewole Joy <span>Rachael.</span></h1>
          <h2>Future Chartered Accountant & Aspiring Entrepreneur.</h2>
          <p className="hero-description">
            Passionate about financial reporting, bookkeeping and business
            management. Committed to continuous learning, professional
            excellence and meaningful impact.
          </p>
          <div className="hero-actions">
            <a href="#about" className="primary-button">Explore My Profile</a>
            <a href="#contact" className="secondary-button">Get In Touch ↗</a>
          </div>
          <div className="hero-note">
            <span>HND 2 ACCOUNTANCY</span>
            <span>THE POLYTECHNIC, IBADAN</span>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-frame">
            <Image
              src="/images/joy.jpg"
              alt="Oyewole Joy Rachael"
              fill
              priority
              sizes="(max-width: 768px) 85vw, 45vw"
              className="portrait"
            />
          </div>
          <div className="image-caption">
            <span>JOY RACHEL</span>
            <small>ACCOUNTANCY & FINANCE</small>
          </div>
        </div>
      </section>

      <section className="intro-strip">
        <span>PROFESSIONAL IDENTITY</span>
        <span>ACADEMIC EXCELLENCE</span>
        <span>LEADERSHIP</span>
        <span>CONTINUOUS GROWTH</span>
      </section>

      <section className="section about-section" id="about">
        <div className="section-label">01 / ABOUT ME</div>
        <div className="section-content">
          <h2>Driven by purpose.<br /><span>Defined by growth.</span></h2>
          <p>
            I am Oyewole Joy Rachael, an HND 2 Accountancy student at
            The Polytechnic, Ibadan, with a strong interest in accounting,
            finance and business management.
          </p>
          <p>
            I have developed a foundation in financial reporting,
            bookkeeping and financial statement recording. Beyond academics,
            I serve as a choir mistress and contribute to administrative
            management and content creation.
          </p>
          <p>
            My ambition is to become a Chartered Accountant, build a
            successful business and continue developing professionally.
          </p>
        </div>
      </section>

      <section className="section education-section" id="education">
        <div className="section-label">02 / EDUCATION</div>
        <div className="section-content">
          <h2>Academic <span>Journey.</span></h2>
          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-dot" />
              <div>
                <small>HND • IN VIEW</small>
                <h3>Higher National Diploma in Accountancy</h3>
                <p>The Polytechnic, Ibadan</p>
              </div>
            </div>
            <div className="timeline-item">
              <span className="timeline-dot" />
              <div>
                <small>COMPLETED</small>
                <h3>National Diploma in Accountancy</h3>
                <p>Lagos State Polytechnic</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="section-label">03 / EXPERIENCE & LEADERSHIP</div>
        <div className="section-content">
          <h2>Experience that <span>shapes me.</span></h2>
          <div className="cards">
            <article className="info-card">
              <span>01</span>
              <h3>Administrator</h3>
              <p className="card-subtitle">Grandstar College</p>
              <p>
                Managed administrative duties, official records,
                documentation and coordination of daily activities.
              </p>
            </article>
            <article className="info-card">
              <span>02</span>
              <h3>Choir Mistress</h3>
              <p className="card-subtitle">Leadership & Coordination</p>
              <p>
                Led choir activities, coordinated rehearsals and
                supported musical performances.
              </p>
            </article>
            <article className="info-card">
              <span>03</span>
              <h3>Course Representative</h3>
              <p className="card-subtitle">Financial Management</p>
              <p>
                Served as course representative, supporting communication
                and coordination among students.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="section-label">04 / PROFESSIONAL SKILLS</div>
        <div className="section-content">
          <h2>What I <span>bring to the table.</span></h2>
          <p className="section-description">
            Skills and capabilities developed through academic learning,
            leadership and practical experience.
          </p>
          <div className="skill-list">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section achievements-section">
        <div className="section-label">05 / RECOGNITION</div>
        <div className="section-content">
          <h2>Achievements & <span>Recognition.</span></h2>
          <div className="award-card">
            <div className="award-icon">✦</div>
            <div>
              <h3>Best Student Award</h3>
              <p>Recognition of academic performance and excellence.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="career-section">
        <p className="eyebrow">LOOKING AHEAD</p>
        <h2>Building a future in <span>accounting and business.</span></h2>
        <p>
          Working towards professional certification through ICAN or ACCA,
          specialising in financial reporting and bookkeeping, and
          establishing a successful business.
        </p>
      </section>

      <section className="contact-section" id="contact">
        <p className="eyebrow">LET&apos;S CONNECT</p>
        <h2>Opportunities begin <span>with a conversation.</span></h2>
        <p>
          Open to internships, mentorship, professional training
          and meaningful collaborations.
        </p>
        <a href="mailto:Oyewolemary225@gmail.com" className="primary-button">
          Send Me an Email ↗
        </a>
        <div className="contact-details">
          <a href="mailto:Oyewolemary225@gmail.com">Oyewolemary225@gmail.com</a>
          <a href="tel:09055136745">09055136745</a>
          <span>Ibadan, Oyo State, Nigeria</span>
        </div>
        <div className="social-links">
          <a href="https://www.tiktok.com/@endlessjoy02" target="_blank">TikTok ↗</a>
          <a href="https://www.facebook.com/" target="_blank">Facebook ↗</a>
          <a href="https://www.snapchat.com/add/e_joy02" target="_blank">Snapchat ↗</a>
        </div>
      </section>

      <footer>
        <a href="#" className="logo">JOY<span>.</span></a>
        <p>© {new Date().getFullYear()} Oyewole Joy Rachael. All rights reserved.</p>
        <span>Designed with purpose.</span>
      </footer>
    </main>
  );
}
