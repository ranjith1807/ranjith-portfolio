import { useState } from 'react';
import { Check, Code2, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { useInView, useSpotlight } from '../hooks/useInView';

export default function Contact() {
  const [ref, isVisible] = useInView({ threshold: 0.14 });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const onMove = useSpotlight();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setStatus({ type: 'error', text: `Please copy directly: ${personalInfo.email}` });
    }
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status.text) setStatus({ type: '', text: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
    );
    const body = encodeURIComponent(
      `Hi Ranjith,\n\n${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`
    );

    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: 'success',
      text: 'Opening your default email client with the message pre-filled.',
    });
  };

  const handleCopyDraft = async () => {
    const draft = `To: ${personalInfo.email}\nSubject: ${form.subject || 'Hello Ranjith'}\nFrom: ${form.name} <${form.email}>\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(draft);
      setStatus({ type: 'success', text: 'Message draft copied to clipboard!' });
    } catch {
      setStatus({ type: 'error', text: 'Unable to access clipboard.' });
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="section-header">
            <span className="section-eyebrow">06 · Contact</span>
            <h2 className="section-title">
              Let&apos;s build something <em>remarkable</em>
            </h2>
            <p className="section-desc">
              Available for Full Stack Developer roles, freelance web applications, React.js/Node.js consulting, and Generative AI integrations.
            </p>
          </div>

          <div className={`contact-grid reveal-stagger ${isVisible ? 'is-visible' : ''}`}>
            <div style={{ '--i': 0 }}>
              <div className="contact-cards">
                <div className="contact-info-card spotlight-card" onMouseMove={onMove}>
                  <div className="contact-info-left">
                    <div className="fact-icon">
                      <Mail size={16} />
                    </div>
                    <div className="contact-info-text">
                      <div className="fact-label">Email</div>
                      <a href={`mailto:${personalInfo.email}`} className="contact-info-value">
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="contact-info-card spotlight-card" onMouseMove={onMove}>
                  <div className="contact-info-left">
                    <div className="fact-icon">
                      <Phone size={16} />
                    </div>
                    <div className="contact-info-text">
                      <div className="fact-label">Phone</div>
                      <a href={personalInfo.phoneHref} className="contact-info-value">
                        {personalInfo.phone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="contact-info-card spotlight-card" onMouseMove={onMove}>
                  <div className="contact-info-left">
                    <div className="fact-icon">
                      <MapPin size={16} />
                    </div>
                    <div className="contact-info-text">
                      <div className="fact-label">Location</div>
                      <div className="contact-info-value">{personalInfo.location}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hero-meta-row">
                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill"
                >
                  <Linkedin size={15} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill"
                >
                  <Github size={15} />
                  <span>GitHub</span>
                </a>
                <a
                  href={personalInfo.socials.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill"
                >
                  <Code2 size={15} />
                  <span>LeetCode</span>
                </a>
              </div>
            </div>

            <form
              className="contact-form spotlight-card"
              style={{ '--i': 1 }}
              onMouseMove={onMove}
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="form-row">
                <div className="field">
                  <label htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Alex Kumar"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="email">Your Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="alex@company.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Full Stack Developer / Freelance Project"
                  value={form.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about the role, timeline, or project scope..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  <Send size={15} />
                  <span>Send via Email</span>
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleCopyDraft}>
                  <Copy size={15} />
                  <span>Copy Draft</span>
                </button>
              </div>

              {status.text ? (
                <p className={status.type === 'error' ? 'form-error' : 'form-feedback'}>
                  {status.text}
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
