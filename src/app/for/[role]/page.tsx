import { notFound } from "next/navigation";
import { portfolios } from "@/data/projects";
import { personalInfo } from "@/data/personal-info";
import Projects from "@/components/portfolio/Projects";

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
  return (
    <div className="wrap">
      <section className="role-heading">
        <p className="mono">{personalInfo.name} / {personalInfo.education[0].school}</p>
        <h1>{track.title}</h1>
        <p className="intro">{track.intro}</p>
      </section>
      <Projects track={track} />
    </div>
  );
}
