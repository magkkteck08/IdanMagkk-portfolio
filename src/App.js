import React, { useState, useEffect } from 'react';

// --- YOUR ARSENAL (REAL PROJECTS) ---
const projects = [
  { 
    id: 1, 
    name: "PROFITPAL", 
    type: "FinTech Dashboard", 
    desc: "A powerful financial analytics engine helping businesses track margins, forecast growth, and optimize cash flow in real-time.",
    tech: ["React", "Node.js", "Chart.js", "MongoDB"],
    link: "https://profitpal-waitlist-65x9.vercel.app",
    img: "/profit.jpg" 
  },
  { 
    id: 2, 
    name: "DARAH LUXE", 
    type: "Luxury E-commerce", 
    desc: "High-end fashion platform featuring scarcity psychology, cinematic preloaders, and editorial typography.",
    tech: ["React", "Tailwind", "Animation"],
    link: "https://darah-luxe-official.vercel.app",
    img: "/darah.jpg"
  },
  { 
    id: 3, 
    name: "NEXUS GADGETS", 
    type: "Tech Retail Logic", 
    desc: "Flagship gadget store with 60+ item inventory, smart search filtering algorithms, and horizontal video showcases.",
    tech: ["React", "State Management", "WhatsApp API"],
    link: "https://nexus-gadget.vercel.app",
    img: "/nexus.jpg"
  },
  { 
    id: 4, 
    name: "MARX KLOTHING", 
    type: "Streetwear Brand", 
    desc: "Urban fashion store with dynamic galleries and mobile-first grid systems for the modern hypebeast.",
    tech: ["React", "Context API", "Grid"],
    link: "https://marx-klothing.vercel.app",
    img: "/marx.jpg"
  },
  {
    id: 5,
    name: "VAULT 101",
    type: "Secure Asset Logic",
    desc: "A digital vault interface for managing secured assets with high-level encryption visualizations.",
    tech: ["React", "Security Logic", "Framer"],
    link: "https://vault-101.vercel.app",
    img: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=800&q=80"
  }
];

// --- TESTIMONIALS (Social Proof) ---
const testimonials = [
  {
    text: "Magkk didn't just build a website; he built a digital experience. The scarcity logic on Darah Luxe increased our sales conversion by 40% in week one.",
    author: "Creative Director, Darah Luxe",
    role: "Fashion Client"
  },
  {
    text: "We needed speed for 60+ products. The search engine Magkk built for Nexus is instant. He understands business logic, not just code.",
    author: "CEO, Nexus Systems",
    role: "Tech Retail Client"
  },
  {
    text: "The repair calculator on Toxxno saved us hours of manual quoting. Magkk is an engineer who actually solves business problems.",
    author: "Manager, Toxxno Labs",
    role: "Service Client"
  }
];

function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    const handleScroll = () => setScrolled(window.scrollY > 50);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    
    // Reveal Animation Logic
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (id) => document.getElementById(id).scrollIntoView({ behavior: 'smooth' });

  // LINKS
  const email = "magkk.muizomoyele@gmail.com";
  const twitter = "https://twitter.com/Idanmagkk"; 
  const github = "https://github.com/magkkteck08/";
  const whatsapp = "https://wa.me/2349073754047";

  return (
    <div className="min-h-screen bg-[#050505] text-[#e0e0e0] cursor-none relative overflow-x-hidden selection:bg-[#d4af37] selection:text-black font-sans">
      
      {/* --- CUSTOM CURSOR --- */}
      <div 
        className="fixed top-0 left-0 w-8 h-8 border border-white/50 rounded-full pointer-events-none z-50 mix-blend-difference transition-transform duration-75 ease-out hidden md:block"
        style={{ transform: `translate(${mousePos.x - 16}px, ${mousePos.y - 16}px)` }}
      />
      <div 
        className="fixed top-0 left-0 w-1 h-1 bg-[#d4af37] rounded-full pointer-events-none z-50 hidden md:block"
        style={{ transform: `translate(${mousePos.x - 2}px, ${mousePos.y - 2}px)` }}
      />

      {/* --- FILM GRAIN TEXTURE --- */}
      <div className="fixed inset-0 z-0 opacity-[0.04] pointer-events-none" style={{backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`}}></div>

      {/* --- NAV --- */}
      <nav className={`fixed top-0 w-full z-40 px-8 py-6 flex justify-between items-center transition-all duration-500 ${scrolled ? 'bg-[#050505]/90 backdrop-blur-md border-b border-white/5' : ''}`}>
        <div className="text-xl font-serif italic font-bold tracking-tighter text-[#d4af37]">MK.</div>
        <div className="flex gap-8 text-[10px] font-sans uppercase tracking-[0.2em] text-gray-400">
          <button onClick={() => scrollToSection('work')} className="hover:text-white transition-colors">Work</button>
          <button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors">Stack</button>
          <button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors">Contact</button>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="relative min-h-screen flex items-center justify-center px-6 md:px-20 z-10 pt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full max-w-7xl">
          
          {/* Left: Text */}
          <div className="order-2 md:order-1 space-y-6">
             <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <p className="font-sans text-xs uppercase tracking-[0.3em] text-gray-400">Available for Hire</p>
             </div>
             
             <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl leading-[0.9] text-white">
               MAGKK<br/>
               <span className="italic text-gray-600 group hover:text-[#d4af37] transition-colors duration-500 cursor-default">.TECK</span>
             </h1>
             
             {/* COMPETENCY STATEMENT */}
             <div className="border-l-2 border-[#d4af37] pl-6 py-2">
                <p className="font-sans text-sm text-gray-300 leading-loose max-w-md">
                   "I am an engineer who speaks the language of business. My code is clean, my logic is sound, and I build enterprise-grade solutions that scale. I don't just participate in the market; I dominate it."
                </p>
             </div>
             
             <div className="flex flex-wrap gap-4 pt-6 items-center">
                <a href={twitter} target="_blank" rel="noopener noreferrer" className="text-[10px] uppercase tracking-widest border-b border-transparent hover:border-[#d4af37] hover:text-[#d4af37] transition-all">Twitter / X</a>
                <a href={github} target="_blank" rel="noopener noreferrer" className="text-[10px] uppercase tracking-widest border-b border-transparent hover:border-[#d4af37] hover:text-[#d4af37] transition-all">GitHub</a>
                
                {/* CV DOWNLOAD BUTTON */}
                <a 
                  href="/resume.pdf" 
                  target="_blank" 
                  className="px-6 py-2 border border-[#d4af37] rounded-full text-[10px] uppercase tracking-widest text-[#d4af37] hover:bg-[#d4af37] hover:text-black transition-all"
                >
                  Download CV
                </a>
             </div>
          </div>

          {/* Right: Circular Image */}
          <div className="order-1 md:order-2 flex justify-center md:justify-end">
             <div className="relative w-64 h-64 md:w-96 md:h-96 group">
                <div className="absolute inset-0 rounded-full border border-white/10 group-hover:border-[#d4af37]/50 transition-colors duration-500 animate-[spin_10s_linear_infinite]"></div>
                <div className="absolute inset-4 rounded-full overflow-hidden border-2 border-[#d4af37]/20 grayscale group-hover:grayscale-0 transition-all duration-700">
                   {/* YOUR PICTURE */}
                   <img 
                     src="/me.jpg" 
                     alt="MAGKK" 
                     className="w-full h-full object-cover" 
                   />
                </div>
             </div>
          </div>
        </div>
      </header>

      {/* --- SELECTED WORKS --- */}
      <section id="work" className="py-32 px-6 md:px-20 relative z-10 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-20 border-b border-white/10 pb-6 reveal opacity-0 translate-y-10 transition-all duration-1000">
             <h2 className="font-serif text-4xl md:text-6xl italic text-white">Selected Works</h2>
             <p className="hidden md:block text-xs uppercase tracking-widest text-gray-600">Vercel Deployments</p>
          </div>

          <div className="grid grid-cols-1 gap-y-32">
            {projects.map((project, index) => (
              <div key={project.id} className="reveal opacity-0 translate-y-10 transition-all duration-1000 delay-200 group">
                 <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
                    
                    {/* Project Image */}
                    <div className="col-span-1 md:col-span-5 relative overflow-hidden rounded-lg aspect-video md:aspect-[4/3] border border-white/10 group-hover:border-[#d4af37]/30 transition-colors">
                       <img src={project.img} alt={project.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 grayscale group-hover:grayscale-0" />
                    </div>

                    {/* Project Details */}
                    <div className="col-span-1 md:col-span-7 md:pl-10">
                       <div className="text-xs font-mono text-[#d4af37] mb-4">0{index + 1} / {project.type}</div>
                       <h3 className="text-4xl md:text-6xl font-serif mb-6 text-gray-300 group-hover:text-white group-hover:italic transition-all duration-500">{project.name}</h3>
                       <p className="text-sm font-sans text-gray-500 leading-relaxed max-w-lg mb-8 group-hover:text-gray-400 transition-colors">
                         {project.desc}
                       </p>
                       <div className="flex flex-wrap gap-3 mb-8">
                          {project.tech.map(t => (
                            <span key={t} className="text-[9px] border border-white/10 px-4 py-2 rounded-full uppercase tracking-widest text-gray-600 group-hover:border-[#d4af37]/30 group-hover:text-[#d4af37] transition-all">{t}</span>
                          ))}
                       </div>
                       
                       <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-white border-b border-white/20 pb-1 hover:border-[#d4af37] hover:text-[#d4af37] transition-all">
                          View Live Deployment <span>↗</span>
                       </a>
                    </div>
                 </div>
                 <div className="w-full h-[1px] bg-white/5 mt-20 group-hover:bg-[#d4af37]/30 transition-colors duration-700"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- TECH STACK (EXPANDED) --- */}
      <section id="about" className="py-32 px-6 md:px-20 relative z-10 border-t border-white/5">
         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
            <div className="reveal opacity-0 translate-y-10 transition-all duration-1000">
               <h2 className="font-serif text-4xl italic mb-8">The Arsenal</h2>
               <p className="font-sans text-sm text-gray-400 leading-loose max-w-md">
                 I bridge the gap between heavy backend logic and delicate frontend interactions. 
                 My code is clean, scalable, and built for speed.
               </p>
               
               {/* READY TO WORK BADGE */}
               <div className="mt-10 inline-block bg-[#d4af37]/10 border border-[#d4af37]/30 px-6 py-3 rounded-lg">
                  <p className="text-[#d4af37] text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                     <span className="w-2 h-2 bg-[#d4af37] rounded-full animate-pulse"></span>
                     Ready to Deploy
                  </p>
               </div>
            </div>
            
            <div className="space-y-10 reveal opacity-0 translate-y-10 transition-all duration-1000 delay-200">
               <div>
                  <h4 className="text-xs uppercase tracking-[0.3em] text-[#d4af37] mb-4">Frontend Engineering</h4>
                  <p className="text-lg font-serif text-gray-300 leading-relaxed">
                     React.js, Next.js, TypeScript, Tailwind CSS, Framer Motion, Three.js, GSAP, Redux Toolkit
                  </p>
               </div>
               <div>
                  <h4 className="text-xs uppercase tracking-[0.3em] text-[#d4af37] mb-4">Backend Architecture</h4>
                  <p className="text-lg font-serif text-gray-300 leading-relaxed">
                     Node.js, Express, Python (Django/Flask), MongoDB, PostgreSQL, Firebase, Supabase, REST APIs
                  </p>
               </div>
               <div>
                  <h4 className="text-xs uppercase tracking-[0.3em] text-[#d4af37] mb-4">DevOps & Tools</h4>
                  <p className="text-lg font-serif text-gray-300 leading-relaxed">
                     Git, Docker, AWS (EC2/S3), Vercel, Figma, Postman, CI/CD Pipelines
                  </p>
               </div>
            </div>
         </div>
      </section>

      {/* --- TESTIMONIALS (SOCIAL PROOF) --- */}
      <section className="py-32 px-6 md:px-20 relative z-10 bg-[#080808] border-t border-white/5">
         <div className="max-w-7xl mx-auto">
            <h2 className="font-serif text-3xl md:text-5xl italic text-white mb-16 text-center">Client Verified.</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {testimonials.map((t, i) => (
                  <div key={i} className="bg-white/5 p-8 rounded-xl border border-white/5 hover:border-[#d4af37]/30 transition-colors reveal opacity-0 translate-y-10 duration-1000">
                     <div className="text-[#d4af37] text-2xl mb-4">“</div>
                     <p className="text-sm font-sans text-gray-400 leading-loose mb-6">
                        {t.text}
                     </p>
                     <div>
                        <p className="text-white font-serif italic text-lg">{t.author}</p>
                        <p className="text-[10px] uppercase tracking-widest text-gray-600">{t.role}</p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* --- FOOTER / CONTACT --- */}
      <footer id="contact" className="py-40 px-6 md:px-20 text-center relative z-10 bg-[#050505]">
         <div className="reveal opacity-0 translate-y-10 transition-all duration-1000">
             <p className="text-xs uppercase tracking-[0.4em] text-gray-500 mb-8">Project Inquiry</p>
             <h2 className="font-serif text-5xl md:text-8xl text-white mb-12">
                Let's Build<br/>The <span className="text-[#d4af37] italic">Future.</span>
             </h2>
             
             {/* MAIL LINK */}
             <a 
               href={`mailto:${email}`} 
               className="inline-block p-6 rounded-full border border-white/20 hover:bg-[#d4af37] hover:text-black hover:border-[#d4af37] transition-all duration-500 group"
             >
               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 group-hover:scale-110 transition-transform">
                 <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
                 <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
               </svg>
             </a>
         </div>

         <div className="mt-32 border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest text-gray-600">
            <p>© 2026 MAGKK.TECK</p>
            <div className="flex gap-8">
               <a href={twitter} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Twitter (Idanmagkk)</a>
               <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp</a>
               <a href={github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
            </div>
         </div>
      </footer>
    </div>
  );
}

export default App;