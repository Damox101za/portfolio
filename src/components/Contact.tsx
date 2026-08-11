import ElectricBorder from "./ElectricBorder";
import "./Contact.css";

const links = [
  { label: "Gmail", href: "mailto:damox101za@gmail.com" },
  { label: "iCloud Mail", href: "mailto:hiltonkholokholo@icloud.com" },
  { label: "GitHub", href: "https://github.com/Damox101za" },
];

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <h2 className="section-title">Get In Touch</h2>
      <p className="contact__intro">
        Open to IT Asset Specialist and junior developer opportunities — always happy to talk
        about problem-solving, systems, or code.
      </p>

      <ElectricBorder color="#7c3aed" thickness={2} className="contact__cta-wrapper">
        <a className="contact__cta" href="mailto:damox101za@gmail.com">
          Email me
        </a>
      </ElectricBorder>

      <ul className="contact__links">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
