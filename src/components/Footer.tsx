import Link from "next/link";
import { personalInfo } from "@/data/personal-info";

export default function Footer() {
  return (
    <footer className="wrap flex flex-wrap justify-between items-center gap-5 border-t border-black/15 py-9 text-sm">
      <span>© {new Date().getFullYear()} {personalInfo.name}</span>
      <div className="flex gap-6">
        <Link prefetch={false} href="/#projects">Projects</Link>
        <a href={personalInfo.social.github}>GitHub</a>
        <a href={"mailto:" + personalInfo.social.email}>Email</a>
      </div>
    </footer>
  );
}
