import Link from "next/link";
import { ArrowUpRight, AudioLines } from "lucide-react";
import { personalInfo } from "@/data/personal-info";

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap flex items-center justify-between">
        <Link prefetch={false} href="/" className="brand">
          <AudioLines size={30} strokeWidth={2.7} />{personalInfo.handle}
        </Link>
        <nav className="flex items-center" aria-label="Main">
          <Link prefetch={false} href="/#projects">Projects</Link>
          <Link prefetch={false} href="/about">About</Link>
          <Link prefetch={false} className="contact-link" href="/contact">Contact <ArrowUpRight size={16} /></Link>
        </nav>
      </div>
    </header>
  );
}
