import { motion } from 'motion/react';
import { Menu, X, Phone, Mail, Instagram, MapPin, Star, ArrowRight, ChevronRight, LayoutGrid, Award, ShieldCheck, Clock } from 'lucide-react';
import { useState, useEffect, type DragEvent } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { cn } from './lib/utils';

// --- Assets & Constants ---
const CONTACT_EMAIL = "langhiyaplys@gmail.com";
const CONTACT_PHONE = "7024718459";
const INSTAGRAM_URL = "https://www.instagram.com/langhiyas_hardware?igsh=MXVoMTI3aTVycnFzYg==";
const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/y52FK3KVyDMqA76eA";
const LOGO_URL = "/logo.png"; // Please upload your logo and name it logo.png in the project root

// Mocking some photos from the provided PDF descriptions
const GALLERY_IMAGES = [
  { url: "https://images.unsplash.com/photo-1549497538-30122aa3dfb4?q=80&w=2674&auto=format&fit=crop", title: "Designer Cabinet Handles", category: "Hardware" },
  { url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2600&auto=format&fit=crop", title: "Luxury Door Solutions", category: "Locks & Handles" },
  { url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=2574&auto=format&fit=crop", title: "Bathroom Brassware", category: "Fittings" },
  { url: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?q=80&w=2670&auto=format&fit=crop", title: "Architectural Plywood", category: "Materials" },
  { url: "https://images.unsplash.com/photo-1600585154340-be6161a26a0c?q=80&w=2670&auto=format&fit=crop", title: "Modern Interior Veneers", category: "Surfacing" },
  { url: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=2670&auto=format&fit=crop", title: "Premium Hardware Display", category: "Showroom" },
];

const PRODUCTS = [
  "Plywood", "Door Lock", "Kitchen Accessories", "PVC Panel", "ACP Sheets", 
  "Charcoal Sheet", "Laminates", "Fevicol", "Wallpaper", "Acrylic Sheet", 
  "WPC Sheets", "Veneers"
];

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== '';

// --- Components ---

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Products', href: '#products' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="/" className="flex items-center gap-3 group">
          <img 
            src={LOGO_URL} 
            alt="Langhiya's Ply & Hardware" 
            className="w-12 h-12 object-cover group-hover:scale-105 transition-transform rounded-lg"
          />
          <div className="hidden sm:block">
            <h1 className="font-display font-bold text-lg leading-none tracking-tight">LANGHIYA'S</h1>
            <p className="text-[10px] uppercase tracking-[0.2em] opacity-60">Ply & Hardware Gallery</p>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-wider">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="hover:text-amber-700 transition-colors">{link.name}</a>
          ))}
          <a href="#contact" className="bg-[#1A1A1A] text-white px-5 py-2 hover:bg-neutral-800 transition-all">Get in Touch</a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-neutral-100 p-6 md:hidden flex flex-col gap-4"
        >
          {navLinks.map(link => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-display border-b border-neutral-50 pb-2"
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#F9F8F6]/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2600&auto=format&fit=crop" 
          className="w-full h-full object-cover scale-105"
          alt="Elegant interior"
        />
        {/* Animated accent gradient */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-white/20 to-transparent z-10" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-20 w-full">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-amber-800 font-medium tracking-[0.4em] uppercase text-[10px] mb-8 block bg-amber-50 self-start px-3 py-1 w-fit rounded-full border border-amber-100/50">
              Est. 2021 | Premium Hardware
            </span>
            <h1 className="text-6xl md:text-8xl font-display leading-[0.85] text-[#1A1A1A] mb-8 tracking-tighter">
              Artistry in <br /> 
              <span className="italic font-light text-amber-900/40">Architectural</span> <br /> 
              Details.
            </h1>
            <p className="text-xl text-neutral-600 mb-12 max-w-lg leading-relaxed font-light">
              Elevating spaces through a curated selection of world-class plywood and hardware. Discover the intersection of durability and high-end design.
            </p>
            <div className="flex flex-wrap gap-5">
              <a href="#gallery" className="bg-[#1A1A1A] text-white px-10 py-5 flex items-center justify-center gap-3 group hover:bg-neutral-800 transition-all rounded-full uppercase text-xs tracking-widest font-bold">
                View Gallery <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#upload" className="bg-white/50 backdrop-blur-sm border border-neutral-200 text-[#1A1A1A] px-10 py-5 flex items-center justify-center gap-3 rounded-full uppercase text-xs tracking-widest font-bold hover:bg-white transition-all shadow-sm">
                 Partner Portal <ChevronRight size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="aspect-[4/5] bg-white p-4 shadow-2xl rounded-2xl overflow-hidden group">
               <img 
                src="https://images.unsplash.com/photo-1588854337236-6889d631faa8?q=80&w=2670&auto=format&fit=crop" 
                className="w-full h-full object-cover rounded-xl transition-transform duration-1000 group-hover:scale-105" 
                alt="Product Showcase"
               />
               <div className="absolute bottom-10 right-10 bg-white/90 backdrop-blur-md p-6 rounded-xl shadow-lg border border-neutral-100 max-w-[200px]">
                  <p className="text-[10px] uppercase tracking-widest text-amber-700 font-bold mb-2">Featured Item</p>
                  <p className="font-display text-lg leading-tight">Brushed Brass Signature series</p>
               </div>
            </div>
            {/* Floating decorative elements */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-50/50 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-20 -left-10 w-64 h-64 bg-amber-100/30 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30 animate-pulse">
        <div className="w-px h-12 bg-neutral-900" />
        <span className="text-[9px] uppercase tracking-[0.3em] font-bold">Scroll</span>
      </div>
    </section>
  );
}

function UploadSection() {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const handleDrag = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setUploadedFiles(prev => [...prev, ...Array.from(e.dataTransfer.files)]);
    }
  };

  return (
    <section id="upload" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl md:text-5xl font-display mb-8">Product <span className="italic font-light">Management</span></h2>
            <p className="text-neutral-500 mb-12 leading-relaxed">
              Are you a supplier or team member? Upload new inventory photos directly to our digital gallery. We support high-resolution RAW, JPEG, and PNG formats for perfect presentation.
            </p>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
               <div className="grid grid-cols-2 gap-6">
                 <div>
                    <label className="text-[10px] uppercase tracking-widest font-bold opacity-50 block mb-2">Item Category</label>
                    <select className="w-full bg-[#F9F8F6] border-b border-neutral-200 py-3 px-4 focus:border-amber-700 outline-none transition-all appearance-none rounded-t-lg">
                      <option>Hardware</option>
                      <option>Plywood</option>
                      <option>Interior Sheets</option>
                      <option>Accessories</option>
                    </select>
                 </div>
                 <div>
                    <label className="text-[10px] uppercase tracking-widest font-bold opacity-50 block mb-2">Internal Title</label>
                    <input type="text" className="w-full bg-[#F9F8F6] border-b border-neutral-200 py-3 px-4 focus:border-amber-700 outline-none transition-all rounded-t-lg" placeholder="e.g. Oak Veneer 2024" />
                 </div>
               </div>

               <div 
                className={cn(
                  "border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300",
                  dragActive ? "border-amber-700 bg-amber-50/50" : "border-neutral-200 bg-[#F9F8F6]"
                )}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
               >
                  <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mx-auto mb-4 text-neutral-400">
                    <LayoutGrid size={24} />
                  </div>
                  <h4 className="font-display text-lg mb-2">Drop product photos here</h4>
                  <p className="text-xs text-neutral-400 mb-6">or click to browse from your device</p>
                  <label className="bg-[#1A1A1A] text-white px-6 py-3 rounded-full text-[10px] uppercase tracking-widest font-bold cursor-pointer hover:bg-neutral-800 transition-colors inline-block">
                    Select Files
                    <input type="file" className="hidden" multiple onChange={(e) => e.target.files && setUploadedFiles(prev => [...prev, ...Array.from(e.target.files!)])} />
                  </label>
               </div>

               {uploadedFiles.length > 0 && (
                 <div className="flex flex-wrap gap-2 pt-4">
                   {uploadedFiles.map((f, i) => (
                     <div key={i} className="bg-amber-50 text-amber-800 text-[10px] px-3 py-1 rounded-full border border-amber-100 flex items-center gap-2">
                       {f.name} <button onClick={() => setUploadedFiles(prev => prev.filter((_, idx) => idx !== i))}>×</button>
                     </div>
                   ))}
                 </div>
               )}

               <button className="w-full bg-amber-700 text-white py-5 rounded-full uppercase text-xs tracking-[0.2em] font-bold hover:bg-amber-800 transition-all shadow-lg shadow-amber-900/10">
                 Sync to Gallery
               </button>
            </form>
          </div>

          <div className="order-1 lg:order-2">
             <div className="relative">
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                   <img 
                    src="https://images.unsplash.com/photo-1541123437800-1bb1317badc2?q=80&w=2670&auto=format&fit=crop" 
                    alt="Upload context" 
                    className="w-full h-full object-cover"
                   />
                </div>
                <div className="absolute -top-10 -right-10 bg-white p-8 rounded-2xl shadow-xl max-w-[240px] hidden md:block">
                   <Award className="text-amber-700 mb-4" size={32} />
                   <p className="font-display text-xl mb-2">Real-time Updates</p>
                   <p className="text-xs text-neutral-500 leading-relaxed">Your uploads go through a quick verification process before appearing live in our premium showroom catalog.</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { label: "Experience", value: "5+ Years", icon: Clock },
    { label: "Quality Checks", value: "Verified", icon: ShieldCheck },
    { label: "Products", value: "500+", icon: LayoutGrid },
    { label: "Service", value: "Expert", icon: Award },
  ];

  return (
    <section className="py-20 border-y border-neutral-200 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center group"
            >
              <stat.icon size={32} className="mb-4 text-neutral-400 group-hover:text-amber-700 transition-colors" />
              <div className="text-3xl font-display font-medium mb-1">{stat.value}</div>
              <div className="text-xs uppercase tracking-widest opacity-50 font-semibold">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductGrid() {
  return (
    <section id="products" className="py-32 bg-[#F9F8F6]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-display mb-6">Premium Material <br /> <span className="italic font-light">Inventory</span></h2>
            <p className="text-neutral-500">We provide an extensive range of hardware and architectural sheets to transform your spaces from ordinary to exceptional.</p>
          </div>
          <div className="text-right">
             <div className="text-5xl font-display text-neutral-200">01</div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {PRODUCTS.map((product, i) => (
            <motion.div
              key={product}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="bg-white p-6 border border-neutral-100 hover:border-amber-700/30 transition-all cursor-default group"
            >
              <span className="text-[10px] text-amber-700/50 mb-2 block font-mono">{(i + 1).toString().padStart(2, '0')}</span>
              <h3 className="text-lg font-display group-hover:text-amber-700 transition-colors">{product}</h3>
              <div className="h-px w-0 group-hover:w-full bg-amber-700/20 transition-all mt-4 duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-6xl font-display mb-6">Expertise in <span className="italic">Curation</span></h2>
          <p className="text-neutral-500 max-w-2xl mx-auto">Visual glimpses into our gallery. From intricate handles to robust plywood solutions, witness quality that speaks for itself.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {GALLERY_IMAGES.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100 mb-4">
                <img 
                  src={img.url} 
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                   <div className="w-12 h-12 rounded-full border border-white flex items-center justify-center text-white">
                      <ChevronRight size={24} />
                   </div>
                </div>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#1A1A1A]/40 font-bold">{img.category}</span>
                <h3 className="text-xl font-display mt-1">{img.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-32 bg-[#1A1A1A] text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-5xl md:text-7xl font-display leading-tight mb-8">
              Mukul <br /> <span className="italic font-light text-neutral-400">Langhiya.</span>
            </h2>
            <div className="space-y-6 text-neutral-400 leading-relaxed text-lg">
              <p>
                Founded by Mukul Langhiya, a seasoned entrepreneur with over 5 years of mastery in the plywood and hardware industry. Our gallery is a testament to the belief that hardware is the jewelry of architecture.
              </p>
              <p>
                We specialize in sourcing the finest materials that combine aesthetic elegance with uncompromised durability. Our commitment is to provide homeowners, architects, and designers with the tools they need to craft spaces that inspire.
              </p>
              <div className="pt-8">
                <div className="flex items-center gap-4 border-t border-neutral-800 pt-8">
                  <div className="w-12 h-12 rounded-full bg-neutral-800 flex items-center justify-center">M</div>
                  <div>
                    <div className="font-display text-white">Mukul Langhiya</div>
                    <div className="text-xs uppercase tracking-widest opacity-60">Director & Founder</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
             <div className="aspect-square bg-gradient-to-tr from-neutral-800 to-neutral-900 border border-neutral-700 p-4">
                <img 
                  src="https://images.unsplash.com/photo-1541123437800-1bb1317badc2?q=80&w=2670&auto=format&fit=crop" 
                  alt="Quality Wood" 
                  className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 transition-all duration-700" 
                />
             </div>
             <div className="absolute -bottom-10 -left-10 w-40 h-40 border border-neutral-600 bg-[#1A1A1A]/80 backdrop-blur-md p-6 flex flex-col justify-center text-center">
                <div className="text-4xl font-display">5+</div>
                <div className="text-[10px] uppercase tracking-widest opacity-60">Years of trust</div>
             </div>
          </div>
        </div>
      </div>
      
      {/* Decorative vertical text */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 rotate-90 hidden xl:block">
        <span className="text-[120px] font-display text-white/5 whitespace-nowrap select-none">ESTABLISHED 2021</span>
      </div>
    </section>
  );
}

function MapSection() {
  const center = { lat: 21.1702, lng: 72.8311 }; // Approximate location for example (Surat/Gujarat context usually)

  if (!hasValidKey) {
    return (
      <section className="py-32 bg-[#F9F8F6]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white border border-neutral-200 p-12 text-center shadow-lg">
            <MapPin size={48} className="mx-auto mb-6 text-amber-700 opacity-50" />
            <h2 className="text-3xl font-display mb-4">Visit Our Gallery</h2>
            <p className="text-neutral-500 mb-8 max-w-md mx-auto">
               To view the interactive map and live ratings, please configure your Google Maps API Key.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href={GOOGLE_MAPS_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-[#1A1A1A] text-white px-8 py-4 uppercase text-sm tracking-widest font-semibold hover:bg-neutral-800 transition-all"
              >
                Open in Google Maps
              </a>
            </div>
            
            {/* Simple Rating Placeholder */}
            <div className="mt-12 pt-12 border-t border-neutral-50 flex flex-col items-center">
               <div className="flex gap-1 text-amber-400 mb-2">
                 {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
               </div>
               <div className="text-2xl font-display">4.9 / 5.0</div>
               <div className="text-xs uppercase tracking-widest opacity-40">Local Professional Rating</div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="h-[600px] relative">
      <APIProvider apiKey={API_KEY} version="weekly">
        <Map
          defaultCenter={center}
          defaultZoom={15}
          mapId="LANGHIYA_MAP"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
          gestureHandling={'greedy'}
          disableDefaultUI={true}
        >
          <AdvancedMarker position={center}>
            <Pin background="#1A1A1A" glyphColor="#fff" />
          </AdvancedMarker>
        </Map>
      </APIProvider>
      <div className="absolute top-10 left-10 z-10 bg-white/90 backdrop-blur-md p-8 shadow-xl border border-neutral-100 max-w-sm">
        <h3 className="font-display text-2xl mb-2">Langhiya's Ply & Hardware</h3>
        <p className="text-sm text-neutral-500 mb-6 font-medium">Click on the marker to get exact coordinates and directions to our showroom.</p>
        <a href={GOOGLE_MAPS_URL} className="text-amber-700 text-sm font-semibold flex items-center gap-2 hover:gap-3 transition-all">
          Get Directions <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-32">
          <div>
            <h2 className="text-5xl md:text-6xl font-display mb-12 italic font-light">Start your <br /> <span className="not-italic font-bold">Project.</span></h2>
            
            <div className="space-y-12">
              <div className="flex gap-6 group">
                <div className="w-14 h-14 border border-neutral-200 flex items-center justify-center shrink-0 group-hover:bg-neutral-50 transition-colors">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest opacity-40 font-bold mb-1">Phone</div>
                  <a href={`tel:${CONTACT_PHONE}`} className="text-2xl font-display hover:text-amber-700 transition-colors">+{CONTACT_PHONE}</a>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 border border-neutral-200 flex items-center justify-center shrink-0 group-hover:bg-neutral-50 transition-colors">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest opacity-40 font-bold mb-1">Email</div>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-2xl font-display hover:text-amber-700 transition-colors">{CONTACT_EMAIL}</a>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 border border-neutral-200 flex items-center justify-center shrink-0 group-hover:bg-neutral-50 transition-colors">
                  <Instagram size={20} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest opacity-40 font-bold mb-1">Social</div>
                  <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-2xl font-display hover:text-amber-700 transition-colors">@langhiyas_hardware</a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#F9F8F6] p-12">
             <h3 className="text-3xl font-display mb-8">Send a Message</h3>
             <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold opacity-50 block mb-2">Your Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-neutral-300 py-3 focus:border-amber-700 outline-none transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold opacity-50 block mb-2">Email Address</label>
                  <input type="email" className="w-full bg-transparent border-b border-neutral-300 py-3 focus:border-amber-700 outline-none transition-all" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold opacity-50 block mb-2">Message</label>
                  <textarea rows={4} className="w-full bg-transparent border-b border-neutral-300 py-3 focus:border-amber-700 outline-none transition-all resize-none" placeholder="How can we help you?" />
                </div>
                <button type="submit" className="w-full bg-[#1A1A1A] text-white py-5 uppercase text-sm tracking-widest font-semibold hover:bg-neutral-800 transition-all mt-8">
                  Get a Consultation
                </button>
             </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white py-20 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
          <div className="flex items-center gap-3">
            <img 
              src={LOGO_URL} 
              alt="Langhiya's Ply & Hardware" 
              className="w-10 h-10 object-cover grayscale brightness-200 rounded-md"
            />
            <div>
              <h1 className="font-display font-bold text-lg leading-none tracking-tight">LANGHIYA'S</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] opacity-40">Ply & Hardware Gallery</p>
            </div>
          </div>
          
          <div className="text-neutral-500 text-sm">
            &copy; {new Date().getFullYear()} Langhiya's Ply & Hardware. All Rights Reserved.
          </div>

          <div className="flex gap-6">
             <a href={INSTAGRAM_URL} className="hover:text-amber-500 transition-colors"><Instagram size={20} /></a>
             <a href={GOOGLE_MAPS_URL} className="hover:text-amber-500 transition-colors"><MapPin size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// --- Main App ---

export default function App() {
  return (
    <div className="antialiased scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <ProductGrid />
        <Gallery />
        <Stats />
        <About />
        <UploadSection />
        <MapSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
