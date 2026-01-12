
import React, { useState } from 'react';
import BackgroundEffects from './components/BackgroundEffects';
import Button from './components/Button';
import Dashboard from './components/Dashboard';
import { Icons } from './constants';

const LandingPage: React.FC<{ onStart: () => void }> = ({ onStart }) => (
  <div className="relative min-h-screen flex flex-col">
    <nav className="flex items-center justify-between px-8 py-6 border-b border-zinc-800/50 backdrop-blur-md sticky top-0 z-40">
      <div className="flex items-center gap-2 group cursor-pointer">
        <div className="w-8 h-8 bg-white text-black flex items-center justify-center font-bold rounded-sm group-hover:bg-zinc-200 transition-colors">A</div>
        <span className="font-semibold tracking-tight text-white">AMS</span>
      </div>
      <div className="flex gap-6 items-center">
        <a href="#features" className="text-sm text-zinc-400 hover:text-white transition-colors hidden md:block">Features</a>
        <a href="#testimonials" className="text-sm text-zinc-400 hover:text-white transition-colors hidden md:block">Clients</a>
        <Button variant="ghost" size="sm" onClick={onStart}>Log In</Button>
        <Button variant="primary" size="sm" onClick={onStart}>Get Started</Button>
      </div>
    </nav>

    <main className="flex-1">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-32 pb-24 text-center md:text-left grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
            Job hunting, <br/><span className="text-zinc-400">orchestrated.</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-xl leading-relaxed">
            The high-performance dashboard for managing your internship and job applications. Stay organized, track progress, and land your dream role with ease.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button size="lg" onClick={onStart} className="gap-2 group">
              Start Tracking Now
              <div className="group-hover:translate-x-1 transition-transform">
                 <Icons.ArrowRight />
              </div>
            </Button>
            <Button size="lg" variant="secondary" className="gap-2 border-zinc-800 bg-transparent">
              View Showcase
            </Button>
          </div>
        </div>
        
        <div className="hidden lg:block animate-in fade-in zoom-in-95 duration-1000 delay-200">
          <div className="relative bg-[#0a0a0a] rounded-xl border border-zinc-800 p-2 shadow-2xl shadow-blue-500/10">
            <div className="bg-[#111] rounded-lg border border-zinc-800 p-8 flex flex-col gap-6 overflow-hidden beam-animation">
               {/* Mock UI Preview */}
               <div className="flex justify-between items-center pb-4 border-b border-zinc-800">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                  </div>
                  <div className="h-4 w-32 bg-zinc-800 rounded"></div>
               </div>
               <div className="grid grid-cols-3 gap-4">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="h-24 bg-zinc-900 border border-zinc-800 rounded-md p-3 flex flex-col gap-2">
                       <div className="h-3 w-3/4 bg-zinc-800 rounded"></div>
                       <div className="h-2 w-1/2 bg-zinc-800/50 rounded"></div>
                    </div>
                  ))}
               </div>
               <div className="h-8 w-full bg-zinc-800/30 rounded flex items-center px-4">
                  <div className="h-2 w-16 bg-zinc-700 rounded"></div>
               </div>
            </div>
            {/* Parallax accent */}
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-blue-600/20 blur-3xl rounded-full"></div>
            <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-indigo-600/20 blur-3xl rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section id="features" className="py-24 border-t border-zinc-800 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Focus on the interview, not the spreadsheet.</h2>
            <p className="text-zinc-400">Ditch the messy Notion pages and manual tracking. Use a system built for speed.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Real-time Tracking", desc: "Instantly update application stages and track your response rates with built-in analytics.", icon: <Icons.Briefcase /> },
              { title: "AI-Powered Insights", desc: "Leverage Gemini to analyze job descriptions and optimize your preparation for every specific role.", icon: <Icons.Brain /> },
              { title: "Universal Filter", desc: "Search and filter through hundreds of applications with sub-millisecond latency.", icon: <Icons.Search /> }
            ].map((feature, i) => (
              <div key={i} className="group p-8 bg-[#0a0a0a] border border-zinc-800 rounded-2xl hover:border-zinc-700 transition-all duration-300">
                <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof Section (Testimonials) */}
      <section id="testimonials" className="py-24 border-t border-zinc-800 bg-[#020202]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-block px-3 py-1 rounded-full border border-zinc-800 text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-6">Testimonials</div>
          <h2 className="text-4xl font-bold text-white mb-16">Trusted by developers worldwide</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Alex Rivers", role: "Software Engineer at Google", text: "AMS changed how I approached my job search. The clean UI kept me sane through 100+ applications.", img: "https://picsum.photos/seed/alex/100/100" },
              { name: "Maya Chen", role: "Frontend Dev at Vercel", text: "Minimal, fast, and exactly what I needed. No bloat, just the data that matters.", img: "https://picsum.photos/seed/maya/100/100" },
              { name: "Liam Smith", role: "Intern at Meta", text: "The AI analysis helped me identify exactly what skills to highlight for each application. It's a game changer.", img: "https://picsum.photos/seed/liam/100/100" }
            ].map((t, i) => (
              <div key={i} className="text-left p-8 rounded-2xl bg-zinc-950 border border-zinc-900 flex flex-col justify-between hover:bg-zinc-900/50 transition-colors">
                 <p className="text-zinc-300 italic mb-8 leading-relaxed">"{t.text}"</p>
                 <div className="flex items-center gap-4">
                    <img src={t.img} alt={t.name} className="w-10 h-10 rounded-full grayscale" />
                    <div>
                      <div className="text-white text-sm font-semibold">{t.name}</div>
                      <div className="text-zinc-500 text-xs">{t.role}</div>
                    </div>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 border-t border-zinc-800 relative overflow-hidden">
         <div className="absolute inset-0 bg-blue-600/5 blur-[120px] pointer-events-none"></div>
         <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">Ready to land your next role?</h2>
            <p className="text-xl text-zinc-400 mb-12">Join thousands of job seekers using AMS to stay organized and efficient.</p>
            <Button size="lg" onClick={onStart} className="px-12 py-4 text-lg">
              Get Started for Free
            </Button>
         </div>
      </section>
    </main>

    <footer className="border-t border-zinc-800 py-20 px-8 bg-[#020202]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
        {/* Left Column: Brand & Author */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white text-black flex items-center justify-center font-bold rounded-sm">A</div>
            <span className="font-bold tracking-tight text-white text-lg">AMS</span>
          </div>
          <div className="space-y-4">
            <p className="text-zinc-300 text-sm font-medium">Built by Arnab Bhattacharya</p>
            <div className="space-y-1">
              <p className="text-zinc-500 text-xs">Computer Science student | Full-Stack / AIML</p>
              <p className="text-zinc-500 text-xs leading-relaxed max-w-xs">
                Passionate about building practical developer tools that simplify the complex.
              </p>
            </div>
          </div>
        </div>

        {/* Middle Column: Links */}
        <div className="space-y-6">
          <h4 className="text-white text-sm font-bold uppercase tracking-widest">Links</h4>
          <ul className="space-y-3">
            <li><a href="#features" className="text-zinc-500 hover:text-white text-sm transition-colors">Features</a></li>
            <li><a href="#" className="text-zinc-500 hover:text-white text-sm transition-colors">Showcase</a></li>
            <li><a href="#" className="text-zinc-500 hover:text-white text-sm transition-colors">GitHub</a></li>
            <li><a href="#" className="text-zinc-500 hover:text-white text-sm transition-colors">Privacy</a></li>
          </ul>
        </div>

        {/* Right Column: Contact */}
        <div className="space-y-6">
          <h4 className="text-white text-sm font-bold uppercase tracking-widest">Contact</h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-2 group">
              <span className="text-zinc-500 text-sm group-hover:text-zinc-300 transition-colors">Email:</span>
              <a href="mailto:arnab@example.com" className="text-zinc-400 hover:text-white text-sm transition-colors">arnab@example.com</a>
            </li>
            <li className="flex items-center gap-2">
              <a href="#" className="text-zinc-500 hover:text-white text-sm transition-colors">LinkedIn</a>
            </li>
            <li className="flex items-center gap-2">
              <a href="#" className="text-zinc-500 hover:text-white text-sm transition-colors">GitHub</a>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-zinc-900 flex justify-between items-center">
        <p className="text-zinc-600 text-[10px] uppercase tracking-widest">© 2024 Application Management System</p>
        <div className="flex gap-4">
           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
           <span className="text-zinc-700 text-[10px] font-mono">SYSTEM_STABLE</span>
        </div>
      </div>
    </footer>
  </div>
);

const App: React.FC = () => {
  const [isStarted, setIsStarted] = useState(false);

  return (
    <div className="min-h-screen">
      <BackgroundEffects />
      {isStarted ? (
        <div className="animate-in fade-in zoom-in-95 duration-500">
           <nav className="flex items-center justify-between px-8 py-4 border-b border-zinc-800/50 backdrop-blur-md sticky top-0 z-50">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setIsStarted(false)}>
              <div className="w-6 h-6 bg-white text-black flex items-center justify-center font-bold text-xs rounded-sm">A</div>
              <span className="font-semibold tracking-tight text-white">AMS</span>
            </div>
            <div className="flex gap-4 items-center">
              <div className="flex items-center gap-2 px-3 py-1 bg-zinc-900 rounded-full border border-zinc-800">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-[10px] text-zinc-400 font-mono">LIVE_DATABASE_CONNECTED</span>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setIsStarted(false)}>Log Out</Button>
            </div>
          </nav>
          <Dashboard />
        </div>
      ) : (
        <LandingPage onStart={() => setIsStarted(true)} />
      )}
    </div>
  );
};

export default App;
