import Image from "next/image";
import ResumeLink from "@/components/portfolio/ResumeLink";
import { personalInfo, resumeProjects } from "@/data/personal-info";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <article className="detail wrap profile">
      <header className="profile-header">
        <Image className="portrait" src={personalInfo.portrait} alt={"Portrait of " + personalInfo.name}
          width={1087} height={1447} loading="eager" />
        <div>
          <p className="mono">{personalInfo.title}</p>
          <h1>{personalInfo.name}</h1>
          <p className="intro">{personalInfo.bio}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <ResumeLink download />
            <a className="resume-link" href={"mailto:" + personalInfo.social.email}>Email me</a>
          </div>
        </div>
      </header>
      <h2>Education</h2>
      {personalInfo.education.map(edu => (
        <section key={edu.school} className="copy">
          <h3>{edu.school}</h3>
          <p>{edu.degree}</p>
          <p>{edu.period}</p>
          <p>{edu.grades}</p>
          <p>{edu.languages}</p>
        </section>
      ))}
      <h2>Internship</h2>
      {personalInfo.experience.map(job => (
        <section id={job.id} key={job.company} className="copy">
          <h3>{job.role}</h3>
          <p>{job.company} · {job.period}</p>
          <ul className="mt-4 list-disc pl-5">
            {job.description.map(line => <li key={line}>{line}</li>)}
          </ul>
        </section>
      ))}
      <h2>Engineering projects</h2>
      {resumeProjects.map(project => (
        <section className="copy" id={project.id} key={project.id}>
          <h3>{project.title}</h3>
          <p className="mono my-2">{project.period}</p>
          <p>{project.contribution}</p>
        </section>
      ))}
    </article>
  );
}
