import Link from "next/link";
import { Code2, Database, Layout, Server, Smartphone, Cpu, Activity, Terminal } from "lucide-react";

export default function Home() {
  const codeSnippet = `const developer = {
  name: "Ahmed Abdallah",
  titles: ["Full-Stack Engineer", "Mobile App Developer"],
  location: "Cairo, Egypt",
  coreStack: ["Next.js", "MERN", "Flutter", "PostgreSQL", "MySQL"],
  infrastructure: ["AWS", "Docker"],
  currentFocus: "Advanced Architectural Refactoring & AI Integration"
};`;

  return (
    <div className="flex flex-col gap-32 pb-24">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-24 lg:pt-32 grid lg:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col gap-8">
          <div className="space-y-4">
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-50 leading-tight">
              Master the Stack.<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-emerald-400">
                From Metal to Cloud.
              </span>
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed max-w-xl">
              I build scalable web architectures, cross-platform mobile solutions, and maintain enterprise hardware infrastructure.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/projects" className="btn-primary">
              Explore My Paths
            </Link>
            <a href="https://github.com/AhmedAbdallah" target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <GithubIcon className="w-5 h-5" />
              View GitHub
            </a>
          </div>
          
          <div className="flex items-center gap-3 text-sm text-slate-400 font-mono mt-4">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            System Status: <span className="text-emerald-400">All Systems Operational</span>
          </div>
        </div>

        {/* Mock Editor Window */}
        <div className="rounded-xl overflow-hidden border border-slate-700 bg-[#1E1E1E] shadow-2xl relative group">
          {/* Editor Header */}
          <div className="bg-[#2D2D2D] px-4 py-3 flex items-center gap-4 border-b border-slate-700">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            </div>
            <div className="flex-1 text-center font-mono text-xs text-slate-400">
              developer.ts — portfolio
            </div>
          </div>
          
          {/* Editor Content */}
          <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto">
            <pre className="text-slate-300">
              <code dangerouslySetInnerHTML={{
                __html: codeSnippet
                  .replace(/const/g, '<span class="text-blue-400">const</span>')
                  .replace(/developer/g, '<span class="text-emerald-300">developer</span>')
                  .replace(/=/g, '<span class="text-blue-400">=</span>')
                  .replace(/([a-zA-Z]+):/g, '<span class="text-blue-300">$1</span>:')
                  .replace(/"([^"]*)"/g, '<span class="text-orange-300">"$1"</span>')
                  .replace(/\[/g, '<span class="text-yellow-300">[</span>')
                  .replace(/\]/g, '<span class="text-yellow-300">]</span>')
                  .replace(/\{/g, '<span class="text-yellow-300">{</span>')
                  .replace(/\}/g, '<span class="text-yellow-300">}</span>')
              }} />
            </pre>
          </div>
          <div className="absolute inset-0 border-2 border-blue-500/0 group-hover:border-blue-500/50 rounded-xl transition-colors duration-500 pointer-events-none"></div>
        </div>
      </section>

      {/* Skills Bento Grid */}
      <section id="skills" className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <Terminal className="w-8 h-8 text-blue-500" />
          <h2 className="text-3xl font-bold">Technical Capabilities</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <div className="bento-card lg:col-span-2 flex flex-col gap-4">
            <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-2 text-blue-500">
              <Layout className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold">Frontend Engineering</h3>
            <p className="text-slate-400 leading-relaxed flex-1">
              Building dynamic, highly responsive user interfaces using modern frameworks. Emphasizing state management, performance, and accessibility.
            </p>
            <div className="flex flex-wrap gap-2 mt-4 font-mono text-xs">
              <span className="px-3 py-1 bg-slate-900 rounded-md border border-slate-700 text-blue-300">Next.js</span>
              <span className="px-3 py-1 bg-slate-900 rounded-md border border-slate-700 text-blue-300">React</span>
              <span className="px-3 py-1 bg-slate-900 rounded-md border border-slate-700 text-blue-300">Tailwind CSS</span>
            </div>
          </div>

          <div className="bento-card flex flex-col gap-4">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-2 text-emerald-500">
              <Server className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold">Backend Systems</h3>
            <p className="text-slate-400 leading-relaxed flex-1">
              Architecting robust APIs and microservices designed for scale.
            </p>
            <div className="flex flex-wrap gap-2 mt-4 font-mono text-xs">
              <span className="px-3 py-1 bg-slate-900 rounded-md border border-slate-700 text-emerald-300">Node.js</span>
              <span className="px-3 py-1 bg-slate-900 rounded-md border border-slate-700 text-emerald-300">Express</span>
            </div>
          </div>

          <div className="bento-card flex flex-col gap-4">
            <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-2 text-purple-500">
              <Smartphone className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold">Mobile Development</h3>
            <p className="text-slate-400 leading-relaxed flex-1">
              Delivering native-like mobile experiences across platforms from a single codebase.
            </p>
            <div className="flex flex-wrap gap-2 mt-4 font-mono text-xs">
              <span className="px-3 py-1 bg-slate-900 rounded-md border border-slate-700 text-purple-300">Flutter</span>
              <span className="px-3 py-1 bg-slate-900 rounded-md border border-slate-700 text-purple-300">Dart</span>
            </div>
          </div>

          <div className="bento-card flex flex-col gap-4">
            <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center mb-2 text-orange-500">
              <Database className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold">Database Architecture</h3>
            <p className="text-slate-400 leading-relaxed flex-1">
              Designing optimized schemas and managing distributed data stores.
            </p>
            <div className="flex flex-wrap gap-2 mt-4 font-mono text-xs">
              <span className="px-3 py-1 bg-slate-900 rounded-md border border-slate-700 text-orange-300">PostgreSQL</span>
              <span className="px-3 py-1 bg-slate-900 rounded-md border border-slate-700 text-orange-300">MongoDB</span>
              <span className="px-3 py-1 bg-slate-900 rounded-md border border-slate-700 text-orange-300">MySQL</span>
            </div>
          </div>

          <div className="bento-card flex flex-col gap-4">
            <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center mb-2 text-red-500">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold">Infrastructure & Hardware</h3>
            <p className="text-slate-400 leading-relaxed flex-1">
              Bridging the gap between software and metal. Deploying to the cloud and managing physical systems.
            </p>
            <div className="flex flex-wrap gap-2 mt-4 font-mono text-xs">
              <span className="px-3 py-1 bg-slate-900 rounded-md border border-slate-700 text-red-300">AWS</span>
              <span className="px-3 py-1 bg-slate-900 rounded-md border border-slate-700 text-red-300">Docker</span>
              <span className="px-3 py-1 bg-slate-900 rounded-md border border-slate-700 text-red-300">Linux</span>
            </div>
          </div>

        </div>
      </section>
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
