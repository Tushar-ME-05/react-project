import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa6';
import { useData } from '../data.js';

export default function Footer() {
  const { personal, contact } = useData();
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} {personal.name}</p>
      <div>
        <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
        <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
        <a href={`mailto:${contact.email}`} aria-label="Email"><FaEnvelope /></a>
      </div>
    </footer>
  );
}
