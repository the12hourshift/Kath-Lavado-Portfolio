import React, { useState } from 'react';

const skills = [
  'GoHighLevel (GHL)', 'AI-assisted operations', 'ChatGPT', 'Google Gemini', 'Claude',
  'Asana', 'ClickUp', 'Project Coordination', 'Workflow & Funnel Creation',
  'A2P Registration', 'Backend Technical Support', 'Customer Support',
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
  const [formStatus, setFormStatus] = useState('');
  const [isSending, setIsSending] = useState(false);

  async function handleContactSubmit(event) {
    event.preventDefault();
    setFormStatus('');
    setIsSending(true);
    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    formData.append('access_key', import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '');
    formData.append('subject', 'New portfolio inquiry for Katherine Joy Lavado');
    formData.append('from_name', 'Katherine Joy Lavado Portfolio');
    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData });
      const result = await response.json();
      if (response.ok && result.success) {
        formElement.reset();
        setFormStatus('Thank you! Your message has been sent. Katherine will be in touch.');
      } else {
        setFormStatus(result.message || 'Something went wrong. Please try again or email Katherine directly.');
      }
    } catch {
      setFormStatus('We could not send your message right now. Please try again or email Katherine directly.');
    } finally {
      setIsSending(false);
    }
  }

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
            with experience in GoHighLevel operations, backend support, customer service, and AI-enabled ways of working.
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

      <section className="content-section section-wrap" id="about">
        <div className="section-heading">
          <p className="eyebrow">01 / ABOUT ME</p>
          <h2>Good work starts<br /><em>with understanding.</em></h2>
        </div>
        <div className="about-copy">
          <p className="about-lead">I believe great support is more than completing tasks. It’s about understanding what needs to be done, paying attention to the details, and helping people move forward with confidence.</p>
          <p>I bring experience in customer communication, GoHighLevel account setup, workflow and funnel creation, A2P registration, hotel reservation management, and technical support. I also use AI tools thoughtfully to support research, organize information, draft and refine content, troubleshoot, and prepare repeatable processes. Within GoHighLevel, I keep up with how AI Studio, Agent Studio, AI-powered workflows, Conversation AI, Voice AI, and knowledge bases can support business operations. My approach combines the speed of AI with human review, sound judgment, and attention to detail.</p>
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
            <article className="skill-card ghl-skill-card">
              <span className="skill-number">01</span><span className="skill-icon">↗</span>
              <h3>GoHighLevel<br />CRM, Automation & AI</h3>
              <p>Supporting CRM operations and backend processes while understanding how HighLevel’s AI tools can extend automation and customer engagement.</p>
              <ul>
                <li>Agency and sub-account setup</li>
                <li>CRM, pipelines, forms and funnels</li>
                <li>Workflow creation and automation</li>
                <li>A2P registration and backend support</li>
                <li>AI Studio and Agent Studio capabilities</li>
                <li>AI-powered workflow actions</li>
                <li>Conversation AI and Voice AI</li>
                <li>AI knowledge bases and agent support</li>
              </ul>
            </article>
            <article className="skill-card featured-skill">
              <span className="skill-number">02</span><span className="skill-icon">✳</span>
              <h3>AI-Enabled<br />Workflows</h3>
              <p>Using large language models to work smarter while keeping accuracy, context, and human review at the center.</p>
              <ul><li>ChatGPT, Google Gemini & Claude</li><li>Research and information synthesis</li><li>Drafting, rewriting & documentation</li><li>Process planning and task support</li></ul>
            </article>
            <article className="skill-card">
              <span className="skill-number">03</span><span className="skill-icon">⌁</span>
              <h3>Project<br />Management Tools</h3>
              <p>Keeping tasks, priorities, updates, and team handoffs visible and organized.</p>
              <ul><li>Asana project coordination</li><li>ClickUp task and workflow management</li><li>Task tracking and follow-through</li><li>Team updates and documentation</li></ul>
            </article>
            <article className="skill-card">
              <span className="skill-number">04</span><span className="skill-icon">◇</span>
              <h3>Customer Care<br />& Admin Support</h3>
              <p>Clear communication, careful information handling, and dependable day-to-day assistance.</p>
              <ul><li>Chat and customer support</li><li>Email ticketing and inquiries</li><li>Data entry and lead management</li><li>Reservations and record scrubs</li></ul>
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
            <div className="learning-note certification-note">
              <span className="learning-kicker">PROFESSIONAL CERTIFICATION</span>
              <div className="learning-note-body">
                <span className="learning-mark" aria-hidden="true">✓</span>
                <div>
                  <h3>GoHighLevel Certified</h3>
                  <p className="certification-level">Level 3</p>
                  <p>Recognized GoHighLevel platform certification, supporting practical expertise in CRM systems, workflows, funnels, and business operations.</p>
                </div>
              </div>
            </div>
            <div className="language-row"><span>LANGUAGES</span><p>English <i /> Tagalog</p></div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-layout section-wrap">
          <div className="contact-photo-wrap">
            <img className="contact-photo" src="/table%20view%202nd.webp" alt="Katherine's workspace with a laptop and leafy plant" loading="lazy" />
            <div className="contact-photo-note">A thoughtful space for focused, dependable work.</div>
          </div>
          <div className="contact-content">
            <p className="eyebrow">05 / LET’S CONNECT</p>
            <h2>Have a role in mind?<br /><em>Let’s start a conversation.</em></h2>
            <p className="contact-intro">Tell me a little about what you’re looking for. I’d be happy to hear from you.</p>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="form-row">
                <label>Your name<input type="text" name="name" placeholder="Full name" autoComplete="name" required /></label>
                <label>Email address<input type="email" name="email" placeholder="you@example.com" autoComplete="email" required /></label>
              </div>
              <label>What can I help you with?
                <select name="inquiry_type" defaultValue="" required>
                  <option value="" disabled>Select an inquiry</option>
                  <option>Virtual assistance</option>
                  <option>GoHighLevel / backend support</option>
                  <option>Customer support</option>
                  <option>Administrative support</option>
                  <option>Other opportunity</option>
                </select>
              </label>
              <label>Your message<textarea name="message" rows="4" placeholder="Share a few details about the role, project, or support you need..." required /></label>
              <input type="checkbox" name="botcheck" className="hidden" tabIndex="-1" autoComplete="off" />
              <button className="button button-primary form-submit" type="submit" disabled={isSending}>{isSending ? 'Sending…' : 'Send message'} <Arrow /></button>
              {formStatus && <p className="form-status" role="status">{formStatus}</p>}
            </form>
            <div className="contact-direct"><span>Prefer email?</span> <a href="mailto:katherinejnlavdo@gmail.com">katherinejnlavdo@gmail.com</a><span className="contact-direct-divider">·</span><a href="tel:+639565581018">+63 956 558-1018</a></div>
          </div>
        </div>
      </section>

      <footer className="site-footer"><a className="wordmark" href="#home">K<span>.</span>L</a><p>© {new Date().getFullYear()} Katherine Joy Lavado. All rights reserved.</p><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}