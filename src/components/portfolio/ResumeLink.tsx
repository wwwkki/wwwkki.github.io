import { Download, FileText } from "lucide-react";
import { personalInfo } from "@/data/personal-info";

export default function ResumeLink({ download = false, compact = false }: {
  download?: boolean;
  compact?: boolean;
}) {
  const Icon = download ? Download : FileText;
  return (
    <a
      className={compact ? "resume-link" : "action secondary"}
      href={personalInfo.resume}
      hrefLang="zh-CN"
      type="application/pdf"
      download={download}
      target={download ? undefined : "_blank"}
      rel={download ? undefined : "noopener noreferrer"}
    >
      <Icon size={17} aria-hidden />
      {download ? "Download résumé" : "Résumé"} (PDF, Chinese)
    </a>
  );
}
