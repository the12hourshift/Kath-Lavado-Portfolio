import React from 'react';

const skills = [
  'GoHighLevel (GHL)', 'Customer Support', 'Chat Support',
  'Workflow & Funnel Creation', 'A2P Registration', 'Backend Technical Support',
  'Data Entry', 'Graphic Design', 'Email Ticketing', 'Lead Management'
];

const experience = [
  {
    company: 'Level 9 Virtual',
    role: 'Virtual Assistant',
    period: '2020 — 2024',
    details: [
      'Set up GoHighLevel agency and sub-accounts.',
      'Created workflows and funnels to support business operations.',
      'Assisted with A2P registration and backend technical support.'
    ]
  },
  {
    company: 'Zephyr',
    role: 'Customer Service Representative',
    period: '2019',
    details: [
      'Handled hotel reservation bookings and related customer information.',
      'Performed data entry and arrival and no-show record scrubs.'
    ]
  },
  {
    company: '365ChatSupport',
    role: 'Chat Support Representative',
    period: '2016 — 2019',
    details: [
      'Managed chats across different accounts and lines of business.',
      'Responded to customer inquiries, collated leads, and maintained customer details.'
    ]
  },
  {
    company: 'IBM Daksh',
    role: 'Chat Support Representative',
    period: '',
    details: [
      'Handled multiple customer chats and general application inquiries.',
      'Addressed billing concerns through email ticketing and reviewed potentially fraudulent accounts.'
    ]
  },
  {
    company: 'TELUS International Philippines',
    role: 'Chat Support Representative',
    period: '',
    details: [
      'Assisted customers with computer parts and product-related inquiries.',
      'Helped check compatibility for spare parts, replacements, and computer upgrades.'
    ]
  }
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function App() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Katherine Lavado home">K<span>.</span>L</a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#expertise">Expertise</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
        </nav>
        <a className="nav-contact" href="#contact">Let’s connect <Arrow /></a>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> VIRTUAL ASSISTANT · CUSTOMER SUPPORT</p>
          <h1>Thoughtful support.<br /><em>Smoother operations.</em></h1>
          <p className="hero-lede">
            I’m Katherine Joy Lavado, a detail-oriented Virtual Assistant and Customer Support Professional
            with experience in GoHighLevel operations, backend support, and customer service.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#experience">Explore my experience <Arrow /></a>
            <a className="text-link" href="mailto:katherinejnlavdo@gmail.com">Get in touch</a>
          </div>
          <div className="hero-note"><span className="note-dot" /> Open to opportunities</div>
        </div>
        <div className="hero-art">
          <img
            className="hero-photo"
            src="/Kath%20Lavado%20Hero%20post.jpeg"
            alt="Katherine Joy Lavado in a warm, professional workspace"
            fetchPriority="high"
          />
        </div>
        <div className="hero-bottom"><span>BASED IN THE PHILIPPINES</span><span>01 — 05</span></div>
      </section>

      <section className="intro-band">
        <div className="section-wrap intro-inner">
          <p>MY WORK IS ROOTED IN</p>
          <div><span>Clear communication</span><b>✳</b><span>Careful execution</span><b>✳</b><span>Dependable support</span></div>
        </div>
      </section>

      <section className="workspace-showcase" aria-label="Katherine's workspace">
        <div className="workspace-image-wrap">
          <img
            className="workspace-photo"
            src="/table%20view%202nd.webp"
            alt="Katherine working at her desk beside a leafy plant"
            loading="lazy"
          />
        </div>
        <div className="workspace-caption section-wrap">
          <p className="eyebrow">A LOOK INTO MY WORKSPACE</p>
          <p className="workspace-caption-line">A thoughtful space for <em>focused, dependable work.</em></p>
        </div>
      </section>

      <section className="content-section section-wrap" id="about">
        <div className="section-heading">
          <p className="eyebrow">01 / ABOUT ME</p>
          <h2>Good work starts<br /><em>with understanding.</em></h2>
        </div>
        <div className="about-copy">
          <p className="about-lead">I believe great support is more than completing tasks. It’s about understanding what needs to be done, paying attention to the details, and helping people move forward with confidence.</p>
          <p>I bring experience in customer communication, GoHighLevel account setup, workflow and funnel creation, A2P registration, hotel reservation management, and technical support. I’m comfortable working independently or as part of a team, and I value accuracy, efficiency, and continuous learning.</p>
          <div className="about-location"><span className="location-mark">⌖</span><span><strong>Based in</strong><br />Trece Martires, Cavite, Philippines</span></div>
        </div>
      </section>

      <section className="expertise-section" id="expertise">
        <div className="section-wrap">
          <div className="section-heading heading-wide">
            <div><p className="eyebrow">02 / WHAT I BRING</p><h2>Skills that keep<br /><em>work moving.</em></h2></div>
            <p className="heading-aside">A practical mix of platform knowledge, customer care, and operational support.</p>
          </div>
          <div className="skill-grid">
            <article className="skill-card">
              <span className="skill-number">01</span><span className="skill-icon">↗</span>
              <h3>GoHighLevel<br />& Backend Support</h3>
              <p>Helping keep CRM systems organized and business processes running smoothly.</p>
              <ul><li>Agency & sub-account setup</li><li>Workflow and funnel creation</li><li>A2P registration</li><li>Backend technical support</li></ul>
            </article>
            <article className="skill-card featured-skill">
              <span className="skill-number">02</span><span className="skill-icon">✳</span>
              <h3>Customer Care<br />& Communication</h3>
              <p>Clear, attentive support across customer conversations and service requests.</p>
              <ul><li>Chat and customer support</li><li>Email ticketing</li><li>Billing inquiry assistance</li><li>Application and product inquiries</li></ul>
            </article>
            <article className="skill-card">
              <span className="skill-number">03</span><span className="skill-icon">⌁</span>
              <h3>Administrative<br />& Lead Operations</h3>
              <p>Accurate information handling and dependable follow-through on operational tasks.</p>
              <ul><li>Data entry and record scrubs</li><li>Hotel reservations</li><li>Lead collation and details</li><li>Graphic design</li></ul>
            </article>
          </div>
          <div className="skills-strip"><span>ADDITIONAL SKILLS</span><div>{skills.map((skill) => <span className="skill-pill" key={skill}>{skill}</span>)}</div></div>
        </div>
      </section>

      <section className="content-section experience-section section-wrap" id="experience">
        <div className="section-heading">
          <p className="eyebrow">03 / PROFESSIONAL JOURNEY</p>
          <h2>Experience built<br /><em>one conversation at a time.</em></h2>
          <p className="section-subtitle">A range of roles across virtual assistance, customer service, and chat support.</p>
        </div>
        <div className="timeline">
          {experience.map((item, index) => (
            <article className="timeline-item" key={item.company}>
              <div className="timeline-index">{String(index + 1).padStart(2, '0')}</div>
              <div className="timeline-main">
                <div className="timeline-top"><div><h3>{item.company}</h3><p>{item.role}</p></div>{item.period && <span className="period">{item.period}</span>}</div>
                <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="education-section" id="education">
        <div className="section-wrap education-inner">
          <div><p className="eyebrow">04 / EDUCATION</p><h2>Always learning.<br /><em>Always growing.</em></h2></div>
          <div className="education-list">
            <article><span>2013 — 2014</span><div><h3>BSBA Major in HRDM</h3><p>Metro Manila College</p></div></article>
            <article><span>2010 — 2012</span><div><h3>BS HRM</h3><p>Bestlink College of the Philippines</p></div></article>
            <div className="language-row"><span>LANGUAGES</span><p>English <i /> Tagalog</p></div>
          </div>
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <p className="eyebrow">05 / LET’S CONNECT</p>
        <h2>Have a role in mind?<br /><em>Let’s start a conversation.</em></h2>
        <p className="contact-intro">For opportunities, collaborations, or inquiries, feel free to reach out.</p>
        <div className="contact-details">
          <a href="mailto:katherinejnlavdo@gmail.com"><span>EMAIL</span>katherinejnlavdo@gmail.com <Arrow /></a>
          <a href="tel:+639565581018"><span>PHONE</span>+63 956 558-1018 <Arrow /></a>
        </div>
      </section>

      <footer className="site-footer"><a className="wordmark" href="#home">K<span>.</span>L</a><p>© {new Date().getFullYear()} Katherine Joy Lavado. All rights reserved.</p><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}