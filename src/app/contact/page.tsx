import { ArrowUpRight, Mail } from "lucide-react";
import { personalInfo } from "@/data/personal-info";
import ResumeLink from "@/components/portfolio/ResumeLink";

export default function ContactPage() {
  const {email, github} = personalInfo.social;
  return (
    <section className="detail wrap">
      <p className="availability"><span/>Open to opportunities</p>
      <h1>Get in touch</h1>
      <p className="intro">Have a question about a project or an engineering role? Reach me by email.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a className="action" href={"mailto:" + email}><Mail size={17}/>{email}</a>
        <a className="action secondary" href={github}>GitHub <ArrowUpRight size={17}/></a>
        <ResumeLink download />
      </div>
    </section>
  );
}
