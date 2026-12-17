"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useSearchParams } from "next/navigation";

export default function PortfolioBack({ roles }: { roles: {slug: string; label: string}[] }) {
  const slug = useSearchParams().get("role");
  const role = roles.find(item => item.slug === slug);
  return (
    <Link prefetch={false} href={role ? "/for/" + role.slug + "/#projects" : "/#projects"}
      className="inline-flex items-center gap-2 text-sm">
      <ArrowLeft size={16}/> {role ? role.label + " projects" : "All projects"}
    </Link>
  );
}
