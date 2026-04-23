import { ExternalLink, Code2, Cpu, Smartphone } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Enterprise E-Commerce Platform",
      description: "A highly scalable e-commerce architecture built with Next.js 14 App Router, featuring dynamic routing, server components, and a Stripe payment integration.",
      techStack: ["Next.js", "TypeScript", "Stripe", "Tailwind CSS"],
      icon: <Code2 className="w-6 h-6 text-blue-500" />,
      githubUrl: "#",
      liveUrl: "#",
      type: "Web Architecture"
    },
    {
      title: "Cross-Platform Fitness Tracker",
      description: "A Flutter-based mobile application with real-time biometric tracking, custom charting, and offline-first data synchronization.",
      techStack: ["Flutter", "Dart", "Firebase", "SQLite"],
      icon: <Smartphone className="w-6 h-6 text-purple-500" />,
      githubUrl: "#",
      liveUrl: "#",
      type: "Mobile Engineering"
    },
    {
      title: "IoT Smart Home Controller",
      description: "Hardware integration project using ESP32 microcontrollers, MQTT protocol, and a custom Node.js backend for managing smart devices.",
      techStack: ["C++", "Node.js", "MQTT", "React"],
      icon: <Cpu className="w-6 h-6 text-red-500" />,
      githubUrl: "#",
      liveUrl: "#",
      type: "Hardware & IoT"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-24">
      <div className="mb-16 space-y-4">
        <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-slate-50">
          Project Catalog
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl">
          A selection of engineered solutions spanning web architectures, mobile applications, and hardware integrations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div key={index} className="bento-card flex flex-col group">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center border border-slate-700">
                {project.icon}
              </div>
              <div className="flex gap-2">
                <a href={project.githubUrl} className="text-slate-400 hover:text-slate-50 transition-colors p-2 bg-slate-900 rounded-md border border-slate-700">
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a href={project.liveUrl} className="text-slate-400 hover:text-emerald-400 transition-colors p-2 bg-slate-900 rounded-md border border-slate-700">
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
            
            <div className="flex flex-col flex-1">
              <span className="text-xs font-mono text-blue-400 mb-2">{project.type}</span>
              <h3 className="text-xl font-bold mb-3 group-hover:text-blue-400 transition-colors">{project.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm mb-6 flex-1">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 font-mono text-xs mt-auto pt-4 border-t border-slate-700/50">
                {project.techStack.map((tech) => (
                  <span key={tech} className="text-slate-300 bg-slate-900 px-2 py-1 rounded border border-slate-700">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.19-.35 6.5-1.5 6.5-7.1a5.4 5.4 0 0 0-1.5-3.8 5.1 5.1 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0c-2.7-1.8-3.9-1.4-3.9-1.4a5.1 5.1 0 0 0-.1 3.8 5.4 5.4 0 0 0-1.5 3.8c0 5.6 3.3 6.7 6.5 7.1a4.8 4.8 0 0 0-1 3.02v4" />
    </svg>
  );
}
