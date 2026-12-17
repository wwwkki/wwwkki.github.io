import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Simulator from "@/components/simulations/Simulator";
import { Suspense } from "react";
import PortfolioBack from "@/components/portfolio/PortfolioBack";
import { portfolios, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map(({slug}) => ({slug}));
}

async function getProject(params: Promise<{slug: string}>) {
  const {slug} = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) notFound();
  return project;
}

type Props = { params: Promise<{slug: string}> };

export async function generateMetadata({params}: Props) {
  const {title, description} = await getProject(params);
  return {title, description, openGraph: {title, description}, twitter: {title, description}};
}

export default async function ProjectPage({params}: Props) {
  const project = await getProject(params);
  return (
    <article className="detail wrap">
      <Suspense fallback={<Link prefetch={false} href="/#projects">All projects</Link>}>
        <PortfolioBack roles={portfolios.filter(t => t.slug in project.ranks).map(({slug, label}) => ({slug, label}))}/>
      </Suspense>
      <h1>{project.title}</h1>
      <p className="intro">{project.description}</p>
      <div className="mono mt-4">{[project.category,...project.tags].join(" / ")}</div>
      {"simulation" in project ? <Simulator kind={project.simulation}/> :
        "demo" in project ? <div className="my-8">
            <Image src={project.cover} alt={project.title} width={880} height={480} className="mb-5"/>
            <a href={project.demo} className="action">Launch demo <ArrowUpRight size={17}/></a>
          </div> : null}
      <h2>{"caseStudy" in project ? "Design challenge" : "How it works"}</h2>
      <p className="copy">{project.notes}</p>
      {"caseStudy" in project && project.caseStudy.map(section => (
        <section key={section.title} className="mt-8 border-t border-black/15 pt-6">
          <h3>{section.title}</h3>
          <p className="copy mb-3">{section.body}</p>
          <a className="demo-link" href={section.link}>{section.label} <ArrowUpRight size={15}/></a>
        </section>
      ))}
      <div className="flex flex-wrap gap-3 mt-8">
        {project.source && <a className="action secondary" href={project.source}>View on GitHub <ArrowUpRight size={17}/></a>}
        {"caseStudy" in project && project.deployment &&
          <a className="action secondary" href={project.deployment}>Deployment run <ArrowUpRight size={17}/></a>}
      </div>
    </article>
  );
}
