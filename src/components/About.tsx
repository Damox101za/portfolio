import "./About.css";

const facts = [
  { label: "Current Role", value: "IT Asset Specialist" },
  { label: "Future Goal", value: "Full-Stack Computer Scientist" },
  { label: "Learning", value: "Higher Certificate in Information Technology" },
  { label: "Location", value: "South Africa 🇿🇦" },
];

const interests = [
  "Full-Stack Development",
  "Cybersecurity & System Administration",
  "Problem-solving & Algorithm Design",
  "Open Source Contributions",
  "Data Structures & Algorithms",
  "Web Development & Cloud Technologies",
];

export default function About() {
  return (
    <section id="about" className="about">
      <h2 className="section-title">About Me</h2>
      <p className="about__intro">
        I'm <strong>Hilton Kholokholo</strong>, an IT Asset Specialist from South Africa with a
        passion for Computer Science and problem-solving. Currently pursuing a{" "}
        <strong>Higher Certificate in Information Technology</strong>, I'm dedicated to building
        meaningful solutions and expanding my technical expertise.
      </p>

      <div className="about__grid">
        <dl className="about__facts">
          {facts.map((fact) => (
            <div key={fact.label} className="about__fact">
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="about__interests">
          <h3>Key Interests</h3>
          <ul>
            {interests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </div>
      </div>

      <blockquote className="about__quote">
        "Nothing is impossible — but everything has its limits."
      </blockquote>
    </section>
  );
}
