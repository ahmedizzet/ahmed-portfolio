import { Mail, Terminal, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-24">
      <div className="mb-12">
        <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-slate-50 mb-4">
          Establish Connection
        </h1>
        <p className="text-lg text-slate-400">
          Ready to collaborate on your next system architecture or web application? Open a channel below.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Terminal-inspired Box */}
        <div className="rounded-xl overflow-hidden border border-slate-700 bg-[#1E1E1E] shadow-2xl h-fit">
          <div className="bg-[#2D2D2D] px-4 py-3 flex items-center gap-4 border-b border-slate-700">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-slate-500"></div>
              <div className="w-3 h-3 rounded-full bg-slate-500"></div>
              <div className="w-3 h-3 rounded-full bg-slate-500"></div>
            </div>
            <div className="flex-1 text-center font-mono text-xs text-slate-400 flex items-center justify-center gap-2">
              <Terminal className="w-3 h-3" /> bash — ahmed@portfolio:~
            </div>
          </div>
          <div className="p-6 font-mono text-sm leading-relaxed text-slate-300">
            <p className="mb-2"><span className="text-emerald-400">ahmed@portfolio</span>:<span className="text-blue-400">~</span>$ ping -c 3 user</p>
            <p className="text-slate-500 mb-4">PING user (127.0.0.1): 56 data bytes<br/>
              64 bytes from 127.0.0.1: icmp_seq=0 ttl=64 time=0.042 ms<br/>
              64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=0.038 ms<br/>
              64 bytes from 127.0.0.1: icmp_seq=2 ttl=64 time=0.045 ms<br/>
              --- user ping statistics ---<br/>
              3 packets transmitted, 3 packets received, 0.0% packet loss</p>
            
            <p className="mb-2"><span className="text-emerald-400">ahmed@portfolio</span>:<span className="text-blue-400">~</span>$ ./connect.sh</p>
            <p className="text-blue-400">Initializing secure channel...</p>
            <p className="text-emerald-400 mt-2">Listening for incoming connections on port 443.</p>
            <div className="flex items-center gap-2 mt-4 text-slate-500">
              <span className="w-2 h-4 bg-slate-500 animate-pulse"></span>
            </div>
          </div>
        </div>

        {/* Contact Links */}
        <div className="flex flex-col gap-4">
          <a href="mailto:hello@ahmedabdallah.dev" className="bento-card group flex items-center gap-4 hover:border-blue-500/50">
            <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center border border-slate-700 text-slate-400 group-hover:text-blue-400 group-hover:border-blue-500/50 transition-colors">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-50 group-hover:text-blue-400 transition-colors">Email</h3>
              <p className="text-sm text-slate-400">hello@ahmedabdallah.dev</p>
            </div>
            <Send className="w-4 h-4 ml-auto text-slate-600 group-hover:text-blue-500 transition-colors opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0" />
          </a>

          <a href="https://github.com/AhmedAbdallah" target="_blank" rel="noopener noreferrer" className="bento-card group flex items-center gap-4 hover:border-slate-400/50">
            <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center border border-slate-700 text-slate-400 group-hover:text-slate-50 transition-colors">
              <GithubIcon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-50">GitHub</h3>
              <p className="text-sm text-slate-400">@AhmedAbdallah</p>
            </div>
            <ExternalLinkIcon className="w-4 h-4 ml-auto text-slate-600 group-hover:text-slate-400 transition-colors opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0" />
          </a>

          <a href="https://linkedin.com/in/ahmedabdallah" target="_blank" rel="noopener noreferrer" className="bento-card group flex items-center gap-4 hover:border-blue-500/50">
            <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center border border-slate-700 text-slate-400 group-hover:text-blue-500 transition-colors">
              <LinkedinIcon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-50 group-hover:text-blue-500 transition-colors">LinkedIn</h3>
              <p className="text-sm text-slate-400">in/ahmedabdallah</p>
            </div>
            <ExternalLinkIcon className="w-4 h-4 ml-auto text-slate-600 group-hover:text-blue-500 transition-colors opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0" />
          </a>
        </div>
      </div>
    </div>
  );
}

function ExternalLinkIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.19-.35 6.5-1.5 6.5-7.1a5.4 5.4 0 0 0-1.5-3.8 5.1 5.1 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0c-2.7-1.8-3.9-1.4-3.9-1.4a5.1 5.1 0 0 0-.1 3.8 5.4 5.4 0 0 0-1.5 3.8c0 5.6 3.3 6.7 6.5 7.1a4.8 4.8 0 0 0-1 3.02v4" />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
