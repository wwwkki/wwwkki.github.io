import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { portfolios } from "@/data/projects";
import { personalInfo, resumeProjects, roleExperience } from "@/data/personal-info";
import Projects from "@/components/portfolio/Projects";
import ResumeLink from "@/components/portfolio/ResumeLink";

type Props = { params: Promise<{ role: string }> };

export function generateStaticParams() {
  return portfolios.map(track => ({ role: track.slug }));
}

async function getTrack(params: Props["params"]) {
  const { role } = await params;
  const track = portfolios.find(item => item.slug === role);
  if (!track) notFound();
  return track;
}

export async function generateMetadata({ params }: Props) {
  const track = await getTrack(params);
  const title = track.title + " Portfolio";
  const preview = { title: title + " | " + personalInfo.name, description: track.intro };
  return { title, description: track.intro, openGraph: preview, twitter: preview };
}

export default async function RolePage({ params }: Props) {
  const track = await getTrack(params);
  const id = roleExperience[track.slug];
  const project = resumeProjects.find(item => item.id === id);
  return (
    <div className="wrap">
      <section className="role-heading">
        <p className="mono">{personalInfo.name} / {personalInfo.education[0].school}</p>
        <h1>{track.title}</h1>
        <p className="intro">{track.intro}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1">
          <a className="resume-link" href={"/about/#" + id}>
            {project?.title ?? "Communications internship"} <ArrowUpRight size={16} />
          </a>
          <ResumeLink compact />
        </div>
      </section>
      <Projects track={track} />
    </div>
  );
}
