import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { portfolios, projectsFor, type Track } from "@/data/projects";
import Plot from "../simulations/Plot";
import CopyLink from "./CopyLink";

export default function Projects({ track }: { track?: Track }) {
  const visible = projectsFor(track);
  const query = track ? "?role=" + track.slug : "";
  return (
    <section id="projects" className="pb-20 scroll-mt-8">
      <div className="project-bar">
        <h2>Selected projects</h2>
        <CopyLink key={track?.slug ?? "all"} />
      </div>
      <nav className="filters" aria-label="Portfolios by role">
        <Link prefetch={false} href="/#projects" aria-current={!track ? "page" : undefined}>All</Link>
        {portfolios.map(item => (
          <Link key={item.slug} prefetch={false} href={"/for/" + item.slug + "/"}
            aria-current={track?.slug === item.slug ? "page" : undefined}>{item.label}</Link>
        ))}
      </nav>
      <div className={`grid gap-x-6 gap-y-12 sm:grid-cols-2 ${visible.length === 2 ? "" : "lg:grid-cols-3"}`}>
        {visible.map(project => (
          <article className={"caseStudy" in project ? "project featured" : "project"} key={project.slug}>
            <Link prefetch={false} className="project-body" href={"/projects/" + project.slug + "/" + query}>
              {"simulation" in project
                ? <Plot kind={project.simulation} />
                : <Image className="cover" src={project.cover} width={660} height={352} alt="" />}
              <div className="project-summary">
                {"caseStudy" in project && <span className="mono">Software project</span>}
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <span className="demo-link">
                {"caseStudy" in project ? "Read case study" : "View demo"} <ArrowUpRight size={15} />
              </span>
            </Link>
            {project.source && (
              <a className="source-link" href={project.source} aria-label={"GitHub source for " + project.title}>
                GitHub <ArrowUpRight size={14}/>
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
