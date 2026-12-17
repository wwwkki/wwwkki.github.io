import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { personalInfo } from "@/data/personal-info";
import Board from "./Board";
import ResumeLink from "./ResumeLink";

export default function Hero() {
  return (
    <section className="hero">
      <div>
        <div className="hero-identity">
          <Link href="/about/" prefetch={false} aria-label={"About " + personalInfo.name}>
            <Image className="portrait" src={personalInfo.portrait} alt="" width={1087} height={1447} loading="eager" />
          </Link>
          <div>
            <p className="availability"><span />Open to opportunities</p>
            <h1>{personalInfo.name}<span>.</span></h1>
          </div>
        </div>
        <p className="intro">I study Communication Engineering at <strong>Sichuan University</strong>. My projects range from drone navigation and robot vision to optical gas sensing.</p>
        <div className="hero-actions mt-7 flex flex-wrap items-center gap-3">
          <a href="#projects" className="action">View projects <ArrowDown size={17} /></a>
          <ResumeLink />
          <a href={personalInfo.social.github} className="resume-link">
            <FaGithub size={18} /> GitHub <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <Board />
    </section>
  );
}
