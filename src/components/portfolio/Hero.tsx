import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { personalInfo } from "@/data/personal-info";
import Board from "./Board";

export default function Hero() {
  return (
    <section className="hero">
      <div>
        <p className="availability"><span />Open to opportunities</p>
        <h1>Hi, I’m {personalInfo.name}<span>.</span></h1>
        <p className="intro">I study Communication Engineering at Sichuan University. Explore my work in <strong>robotics, vision, AI, software, embedded systems</strong> and <strong>communications</strong>.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="action">View projects <ArrowDown size={17} /></a>
          <a href={personalInfo.social.github} className="action secondary">
            <FaGithub size={18} /> GitHub <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <Board />
    </section>
  );
}
