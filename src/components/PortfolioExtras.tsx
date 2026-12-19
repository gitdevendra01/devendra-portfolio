import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { Download, ExternalLink } from "lucide-react";
import { github } from "./portfolio";

export function available(file: string) {
  return existsSync(join(process.cwd(), "public", file));
}

export function ProfileBadge() {
  return available("profile.jpg") ? (
    <Image src="/profile.jpg" alt="Devendra Kushwah" width={128} height={128}
      className="mb-6 size-32 rounded-2xl object-cover" />
  ) : (
    <div className="mb-6 flex size-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 text-3xl font-bold">DK</div>
  );
}

export function ResumeLinks() {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-5">
      <a href="/resume.pdf" download="Devendra_Kushwah_Resume.pdf" className="secondary-button">
        <Download size={17}/> Download Resume
      </a>
      {github && <a href={github} target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-blue-300 hover:underline">
        GitHub <ExternalLink size={15}/>
      </a>}
    </div>
  );
}
