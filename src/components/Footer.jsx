import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {year} {personalInfo.name}. Built with React.js &amp; Vite.
        </p>

        <div className="footer-links">
          <a href={personalInfo.socials.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={personalInfo.socials.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={personalInfo.socials.leetcode} target="_blank" rel="noreferrer">
            LeetCode
          </a>
          <a href="#top" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <span>Top</span>
            <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}

