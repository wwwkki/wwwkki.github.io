import { personalInfo } from "@/data/personal-info";

export default function AboutPage() {
  return (
    <article className="detail wrap">
      <p className="mono">Background</p>
      <h1>About me</h1>
      <p className="intro">{personalInfo.bio}</p>
      <h2>Education</h2>
      {personalInfo.education.map(edu => (
        <section key={edu.school} className="copy">
          <h3>{edu.school}</h3>
          <p>{edu.degree}</p>
          <p>{edu.period}</p>
        </section>
      ))}
      <h2>Experience</h2>
      {personalInfo.experience.map(job => (
        <section key={job.company} className="copy">
          <h3>{job.role}</h3>
          <p>{job.company} · {job.period}</p>
          <ul className="mt-4 list-disc pl-5">
            {job.description.map(line => <li key={line}>{line}</li>)}
          </ul>
        </section>
      ))}
    </article>
  );
}
