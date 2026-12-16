import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Simulator from "@/components/Simulator";
import { Suspense } from "react";
import PortfolioBack from "@/components/PortfolioBack";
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
      {"simulation" in project
        ? <Simulator kind={project.simulation}/>
        : <div className="my-8">
            <Image src={project.cover} alt={project.title} width={880} height={480} className="mb-5"/>
            <a href={project.demo} className="action">Launch demo <ArrowUpRight size={17}/></a>
          </div>}
      <h2>How it works</h2>
      <p className="copy">{project.notes}</p>
      {project.source && <a className="action secondary mt-6" href={project.source}>View source <ArrowUpRight size={17}/></a>}
    </article>
  );
}
