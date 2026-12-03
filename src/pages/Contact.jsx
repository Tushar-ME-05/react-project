import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaDownload, FaEnvelope, FaGithub, FaLinkedin, FaPaperPlane, FaPhone } from 'react-icons/fa6';
import { Button, PageHero, Reveal, Tilt } from '../components/ui.jsx';
import { useData } from '../data.js';

const empty = { name: '', email: '', subject: '', message: '' };

function validate(f) {
  const e = {};
  if (!f.name.trim()) e.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Enter a valid email address.';
  if (f.message.trim().length < 10) e.message = 'Write at least 10 characters.';
  return e;
}

export default function Contact() {
  const { contact } = useData();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [resumeNote, setResumeNote] = useState(false);

  const mailto = `mailto:${contact.email}`;
  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (event) => {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      event.target.elements[Object.keys(found)[0]].focus();
      return;
    }
    setStatus('sending');
    const subject = form.subject || `Portfolio message from ${form.name}`;
    if (contact.formEndpoint) {
      try {
        const res = await fetch(contact.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...form, subject }) });
        if (!res.ok) throw new Error(res.status);
        setForm(empty);
        setStatus('sent');
      } catch {
        setStatus('error');
      }
    } else {
      // No backend configured: hand the message to the visitor's email app.
      setTimeout(() => {
        window.location.href = `${mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`)}`;
        setStatus('draft');
      }, 1200);
    }
  };

  const channels = [
    [FaEnvelope, 'Email', contact.email, mailto],
    [FaPhone, 'Phone', contact.phone, `tel:${contact.phone}`],
    [FaLinkedin, 'LinkedIn', 'tushar-meshram', contact.linkedin],
    [FaGithub, 'GitHub', 'Tushar-ME-05', contact.github],
  ];

  const field = (name, label, props = {}) => {
    const Tag = props.rows ? 'textarea' : 'input';
    return (
      <label className="field">
        <Tag name={name} value={form[name]} onChange={set} placeholder=" " aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined} {...props} />
        <span>{label}</span>
        {errors[name] && <em id={`${name}-error`}>{errors[name]}</em>}
      </label>
    );
  };

  const messages = {
    sent: 'Message sent. Thank you!',
    draft: 'Your email app should now be open with the message ready. Press send there to deliver it.',
    error: 'The message could not be sent. Please use the email button instead.',
  };

  return (
    <div className="page contact">
      <PageHero planet="venus" layout="left" eyebrow="Contact · Golden sky" title="Let's Build Something Extraordinary Together" lead="Have a role or a project in mind? Reach me on any channel below.">
        <div className="actions">
          <Button onClick={() => { document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' }); document.querySelector('#contact-form input').focus({ preventScroll: true }); }}>Contact Me</Button>
          <Button href={mailto} variant="ghost"><FaEnvelope /> Send Email</Button>
          {contact.resumeUrl
            ? <Button href={contact.resumeUrl} variant="ghost" download><FaDownload /> Download Resume</Button>
            : <Button variant="ghost" onClick={() => setResumeNote(true)}><FaDownload /> Download Resume</Button>}
        </div>
        {resumeNote && <p className="notice" role="status">The resume file is not online yet. <a href={`${mailto}?subject=Resume%20request`}>Request a copy by email</a>.</p>}
      </PageHero>

      <section className="contact-grid">
        <div className="channels">
          {channels.map(([Icon, label, value, href], i) => (
            <Reveal key={label} delay={i * 0.07}>
              <Tilt className="channel">
                <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
                  <Icon aria-hidden="true" />
                  <span><b>{label}</b>{value}</span>
                </a>
              </Tilt>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <form id="contact-form" className="card form" onSubmit={submit} noValidate>
            <h2>Send a message</h2>
            {field('name', 'Your name', { autoComplete: 'name' })}
            {field('email', 'Your email', { type: 'email', autoComplete: 'email' })}
            {field('subject', 'Subject (optional)')}
            {field('message', 'Message', { rows: 5 })}
            <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Launching…' : contact.formEndpoint ? 'Send Message' : 'Open in Email App'}
              <FaPaperPlane />
            </button>
            <AnimatePresence>
              {status === 'sending' && (
                <motion.div className="launch" aria-hidden="true" initial={{ x: 0, y: 0, opacity: 1 }} animate={{ x: 320, y: -420, opacity: 0, rotate: 8 }} transition={{ duration: 1.2, ease: 'easeIn' }}>
                  <FaPaperPlane />
                </motion.div>
              )}
            </AnimatePresence>
            <p className="form-status" role="status">{messages[status]}</p>
          </form>
        </Reveal>
      </section>
    </div>
  );
}
