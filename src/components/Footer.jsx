import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {year} <span className="footer-brand">{personalInfo.name}</span> · Freelancer &amp; Full Stack Developer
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
          <a href="#top">
            <span>Back to top</span>
            <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
