import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group relative p-6 rounded-2xl bg-surface border border-white/5 hover:border-accent/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)] flex flex-col gap-4">
      <div>
        <h3 className="text-primary font-semibold text-lg mb-2">
          {project.title}
        </h3>
        <p className="text-secondary text-sm leading-relaxed">
          {project.description}
        </p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 rounded-md bg-surface-2 text-accent font-mono text-xs border border-accent/20"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex gap-4 pt-2 border-t border-white/5">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-secondary hover:text-primary transition-colors text-sm"
          >
            <FaGithub size={15} />
            <span>GitHub</span>
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-secondary hover:text-primary transition-colors text-sm"
          >
            <ExternalLink size={15} />
            <span>Live Demo</span>
          </a>
        )}
      </div>
    </div>
  );
}
