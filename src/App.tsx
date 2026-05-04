/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Phone, MapPin, Clock, UtensilsCrossed, 
  Sparkles, Users, Star, Instagram, Facebook, 
  MessageCircle, ArrowRight, ChevronRight
} from 'lucide-react';

const specialties = [
  { name: "Chicken Karahi", desc: "Succulent chicken cooked in a traditional iron wok with fresh tomatoes and green chilies.", price: "PKR 2,800" },
  { name: "Mutton Handi", desc: "Slow-cooked mutton in a creamy clay pot gravy with aromatic whole spices.", price: "PKR 2,400" },
  { name: "BBQ Platter", desc: "An assortment of Seekh Kebabs, Tikka Boti, and Malai Boti served with hot naan.", price: "PKR 3,200" },
  { name: "Biryani", desc: "Long-grain basmati rice layered with spiced meat and saffron, a Lahori favorite.", price: "PKR 1,950" },
  { name: "Seekh Kebabs", desc: "Finely minced beef skewers grilled over charcoal for a smoky, tender finish.", price: "PKR 1,800" },
  { name: "Afghani Pulao", desc: "Sweet and savory rice with carrots, raisins, and tender pieces of lamb.", price: "PKR 2,600" },
];

const testimonials = [
  { name: "Ali Raza", dish: "Chicken Karahi", review: "Hands down the best Karahi I've had in Gulberg. The spice level was perfect and the meat was so tender.", rating: 5 },
  { name: "Ahmed Khan", dish: "BBQ Platter", review: "The smoky flavor of the platter is unmatched. A must-try for local BBQ lovers.", rating: 5 },
  { name: "Usman Sheikh", dish: "Mutton Handi", review: "Authentic taste and premium ambiance. Great for family dinners.", rating: 5 },
];

const Counter = ({ value, label }: { value: string, label: string }) => {
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value.replace(/\D/g, ''));
  const suffix = value.replace(/[0-9]/g, '');

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = numericValue / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= numericValue) {
        setCount(numericValue);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [numericValue]);

  return (
    <div className="text-center group">
      <div className="text-4xl md:text-5xl font-display font-medium text-brand-bronze mb-2 group-hover:-translate-y-1 transition-transform">
        {count}{suffix}
      </div>
      <div className="text-brand-cream/30 text-[9px] uppercase tracking-[0.3em] font-bold">{label}</div>
    </div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Menu', href: '#menu' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-brand-charcoal text-brand-cream selection:bg-brand-gold selection:text-brand-charcoal">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-brand-charcoal/95 backdrop-blur-xl py-4 shadow-2xl border-b border-brand-bronze/10' : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="relative group">
            <h1 className="text-2xl md:text-3xl font-display font-semibold tracking-tighter cursor-pointer flex items-center gap-2">
              <span className="w-8 h-8 rounded-full border border-brand-bronze/50 flex items-center justify-center text-xs font-sans text-brand-bronze">DZ</span>
              Dawat-e-Zouq
            </h1>
            <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-bronze group-hover:w-full transition-all duration-500"></div>
          </div>

          <div className="hidden md:flex items-center space-x-12">
            <div className="flex space-x-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-xs uppercase tracking-[0.2em] font-bold text-brand-cream/60 hover:text-brand-bronze transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <a 
              href="#contact"
              className="px-8 py-3 bg-brand-bronze text-brand-charcoal font-bold rounded-none border border-brand-bronze hover:bg-transparent hover:text-brand-bronze transition-all"
            >
              Reserve Table
            </a>
          </div>

          <button 
            className="md:hidden text-brand-bronze"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-brand-charcoal border-b border-brand-gold/10 p-6 md:hidden shadow-2xl"
            >
              <div className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    className="text-lg font-medium hover:text-brand-gold border-b border-brand-cream/5 pb-2 inline-block"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                <a 
                  href="#contact"
                  className="w-full py-4 bg-brand-gold text-brand-charcoal text-center font-bold rounded-xl"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Reserve Table
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-brand-forest)_0%,transparent_70%)] opacity-30"></div>
        <div className="absolute inset-0 bg-linear-to-b from-brand-charcoal via-transparent to-brand-charcoal"></div>
        
        <div className="max-w-5xl mx-auto px-6 text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-4 mb-8">
              <div className="h-px w-8 bg-brand-bronze/40"></div>
              <span className="text-brand-bronze uppercase tracking-[0.4em] text-xs font-bold">
                Gulberg's Finest Gastronomy
              </span>
              <div className="h-px w-8 bg-brand-bronze/40"></div>
            </div>

            <h1 className="text-6xl md:text-9xl font-display font-medium leading-[0.95] mb-10 tracking-tighter">
              Authentic <br />
              <span className="italic text-brand-bronze serif">Traditional</span> Taste
            </h1>
            
            <p className="text-lg md:text-xl text-brand-cream/60 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
              Experience the soul of Lahore through age-old recipes, premium charcoal BBQ, and artisanal handis.
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <a 
                href="https://wa.me/923235460345" 
                target="_blank"
                rel="noopener noreferrer"
                className="group px-12 py-5 bg-brand-bronze text-brand-charcoal font-bold hover:bg-brand-forest hover:text-brand-cream transition-all duration-500 shadow-2xl flex items-center justify-center gap-3"
              >
                Book a Table
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#menu"
                className="group flex items-center gap-2 text-brand-bronze font-bold uppercase tracking-widest text-sm hover:text-brand-cream transition-colors"
              >
                Explore Menu
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="flex flex-wrap items-center justify-center gap-12 md:gap-24 mt-24 pt-12 border-t border-brand-bronze/10"
          >
            <div className="text-center">
              <div className="text-3xl font-display text-brand-bronze mb-1">1k+</div>
              <div className="text-[10px] uppercase tracking-[0.2em] opacity-40">Monthly Diners</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-display text-brand-bronze mb-1">5★</div>
              <div className="text-[10px] uppercase tracking-[0.2em] opacity-40">Google Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-display text-brand-bronze mb-1">50+</div>
              <div className="text-[10px] uppercase tracking-[0.2em] opacity-40">Secret Spices</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Menu Highlights Section */}
      <section id="menu" className="py-40 bg-[linear-gradient(to_bottom,var(--color-brand-charcoal),#141414)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center mb-24 text-center">
            <span className="text-brand-bronze uppercase tracking-[0.3em] text-xs font-bold mb-4">The Selection</span>
            <h3 className="text-5xl md:text-6xl font-display font-medium mb-6">Culinary Masterpieces</h3>
            <p className="text-brand-cream/40 max-w-md mx-auto text-sm leading-relaxed">Each dish is a testament to our heritage, prepared with patience and precision.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {specialties.map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group group/item"
              >
                <div className="relative aspect-4/5 bg-brand-cream/3 overflow-hidden mb-8 border border-brand-bronze/10">
                  <div className="absolute inset-0 bg-linear-to-t from-brand-charcoal via-transparent to-transparent opacity-60"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-brand-bronze/20 text-6xl font-display italic group-hover/item:scale-110 transition-transform duration-700">
                    {item.name[0]}
                  </div>
                  <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover/item:translate-y-0 group-hover/item:opacity-100 transition-all duration-500">
                    <button className="w-full py-3 bg-brand-bronze text-brand-charcoal font-bold text-xs uppercase tracking-widest transition-colors mb-2">Order Now</button>
                  </div>
                </div>
                <div className="flex justify-between items-baseline mb-3">
                  <h4 className="text-2xl font-display font-medium tracking-tight group-hover/item:text-brand-bronze transition-colors">{item.name}</h4>
                  <div className="h-px grow mx-4 border-t border-dotted border-brand-bronze/20"></div>
                  <span className="text-brand-bronze font-display text-lg">{item.price}</span>
                </div>
                <p className="text-brand-cream/50 text-sm leading-relaxed font-light italic">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-brand-charcoal border-y border-brand-cream/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-brand-bronze uppercase tracking-[0.3em] text-xs font-bold mb-4">Our Heritage</h2>
                <h3 className="text-4xl md:text-5xl font-display font-medium mb-8">About Dawat-e-Zouq</h3>
                <div className="space-y-6 text-brand-cream/60 text-lg leading-relaxed font-light">
                  <p>
                    Nestled in the vibrant heart of Gulberg, Dawat-e-Zouq is more than just a restaurant; it is a repository of Lahori culinary soul. We believe that true taste lies in the integrity of ingredients and the patience of slow cooking.
                  </p>
                  <p>
                    Every Karahi is tossed in traditional black steel, every Kebab hand-pressed, and every spice blend ground in-house. This is where modern Gulberg meets the timeless tradition of the Walled City.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16">
                  {[
                    { icon: Sparkles, text: "Artisanal Spices" },
                    { icon: Users, text: "Family Heritage" },
                    { icon: UtensilsCrossed, text: "Wood-Fired BBQ" }
                  ].map((item, idx) => (
                    <div key={idx} className="flex flex-col items-center lg:items-start group">
                      <div className="w-10 h-10 rounded-full border border-brand-bronze/20 flex items-center justify-center text-brand-bronze mb-4 group-hover:bg-brand-bronze group-hover:text-brand-charcoal transition-all">
                        <item.icon className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] uppercase font-bold tracking-[0.2em]">{item.text}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
            
            <div className="lg:w-1/2 relative flex justify-center">
              {/* High-end decorative geometric pattern */}
              <div className="aspect-3/4 w-full max-w-sm border border-brand-bronze/20 p-4 relative">
                <div className="absolute inset-0 border border-brand-bronze/10 translate-x-4 translate-y-4 -z-10"></div>
                <div className="w-full h-full bg-brand-forest/20 flex flex-col items-center justify-center p-12 text-center border border-brand-bronze/5 italic font-display">
                  <p className="text-3xl text-brand-bronze mb-4 leading-tight">"Where every grain tells a story of tradition."</p>
                  <div className="w-12 h-px bg-brand-bronze/40 mb-2"></div>
                  <span className="text-[10px] uppercase tracking-widest opacity-40">The Dawat Philosophy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-brand-charcoal">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: UtensilsCrossed, title: "Authentic Taste", desc: "True flavors preserved through generations and secret spice blends." },
              { icon: Sparkles, title: "Clean & Hygienic", desc: "We maintain the highest standards of cleanliness in our open kitchens." },
              { icon: Users, title: "Family Environment", desc: "A cozy, premium setting perfect for making memories with loved ones." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-full border border-brand-bronze/10 flex items-center justify-center text-brand-bronze mb-6 group-hover:bg-brand-bronze group-hover:text-brand-charcoal transition-all duration-500">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-display font-medium mb-3 italic tracking-tight">{feature.title}</h4>
                <p className="text-brand-cream/40 text-xs max-w-50 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-40 bg-[#0c0c0c] relative overflow-hidden border-y border-brand-bronze/5">
        <div className="absolute top-0 right-0 w-125 h-125 bg-brand-forest/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center mb-24 text-center">
            <span className="text-brand-bronze uppercase tracking-[0.3em] text-xs font-bold mb-4">Patron Reviews</span>
            <h3 className="text-5xl font-display font-medium">Guest Experiences</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {testimonials.map((t, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -8 }}
                className="bg-white/1 p-12 border border-brand-bronze/10 flex flex-col justify-between relative group"
              >
                <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-brand-bronze/30"></div>
                <div>
                  <div className="flex gap-1 mb-8">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-brand-bronze text-brand-bronze" />
                    ))}
                  </div>
                  <p className="text-xl italic font-light leading-snug mb-10 text-brand-cream/80">
                    "{t.review}"
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-brand-bronze/20 flex items-center justify-center text-brand-bronze font-display text-xs">
                    {t.name[0]}
                  </div>
                  <div>
                    <h5 className="text-xs uppercase font-bold tracking-widest">{t.name}</h5>
                    <span className="text-[10px] text-brand-bronze/40 uppercase tracking-tighter">Ordered: {t.dish}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation / Contact Section */}
      <section id="contact" className="py-40 bg-brand-charcoal">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
            {/* Left Column: Info */}
            <div>
              <span className="text-brand-bronze uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Reservations</span>
              <h3 className="text-5xl font-display font-medium mb-12">Get in Touch</h3>
              
              <div className="space-y-12 mb-16">
                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 border border-brand-bronze/20 flex items-center justify-center text-brand-bronze group-hover:bg-brand-bronze group-hover:text-brand-charcoal transition-all">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-bold tracking-[0.2em] mb-2 opacity-40">The Address</h4>
                    <p className="text-lg font-display italic">Main Blvd, Gulberg II, Lahore, Pakistan</p>
                  </div>
                </div>
                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 border border-brand-bronze/20 flex items-center justify-center text-brand-bronze group-hover:bg-brand-bronze group-hover:text-brand-charcoal transition-all">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-bold tracking-[0.2em] mb-2 opacity-40">Direct Contact</h4>
                    <p className="text-lg font-display italic">0323-5460345</p>
                  </div>
                </div>
                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 border border-brand-bronze/20 flex items-center justify-center text-brand-bronze group-hover:bg-brand-bronze group-hover:text-brand-charcoal transition-all">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-bold tracking-[0.2em] mb-2 opacity-40">Dining Hours</h4>
                    <p className="text-lg font-display italic">Daily: 1 PM – 12 AM</p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="w-full h-80 border border-brand-bronze/10 flex flex-col items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v10/static/74.34,31.52,14/800x400?access_token=none')] opacity-30 grayscale scale-110 group-hover:scale-100 transition-transform duration-[2000ms]"></div>
                <div className="relative z-10 p-10 text-center bg-brand-charcoal/80 backdrop-blur-sm border border-brand-bronze/20">
                  <MapPin className="w-6 h-6 text-brand-bronze mx-auto mb-4" />
                  <span className="text-[10px] uppercase font-bold tracking-[0.3em] block">Explore Our Location</span>
                </div>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 border-t border-l border-brand-bronze/40"></div>
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b border-r border-brand-bronze/40"></div>
              
              <div className="p-12 border border-brand-bronze/10 bg-white/1">
                <form className="space-y-8" onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const name = formData.get('name');
                  const guests = formData.get('guests');
                  const date = formData.get('date');
                  const text = `Hi Dawat-e-Zouq, I'm ${name}. I'd like to reserve a table for ${guests} people on ${date}.`;
                  window.open(`https://wa.me/923235460345?text=${encodeURIComponent(text)}`, '_blank');
                }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40">Client Name</label>
                      <input 
                        type="text" 
                        name="name"
                        required
                        className="w-full bg-transparent border-b border-brand-cream/10 py-3 focus:border-brand-bronze outline-none transition-all font-display italic text-xl"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40">Phone Number</label>
                      <input 
                        type="tel" 
                        name="phone"
                        required
                        className="w-full bg-transparent border-b border-brand-cream/10 py-3 focus:border-brand-bronze outline-none transition-all font-display italic text-xl"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40">Guests</label>
                      <select 
                        name="guests"
                        className="w-full bg-transparent border-b border-brand-cream/10 py-3 focus:border-brand-bronze outline-none transition-all font-display italic text-xl cursor-pointer"
                      >
                        <option className="bg-brand-charcoal text-white">02 People</option>
                        <option className="bg-brand-charcoal text-white">04 People</option>
                        <option className="bg-brand-charcoal text-white">06+ People</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40">Date</label>
                      <input 
                        type="date" 
                        name="date"
                        required
                        className="w-full bg-transparent border-b border-brand-cream/10 py-3 focus:border-brand-bronze outline-none transition-all font-display italic text-xl"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40">Particular Requests</label>
                    <textarea 
                      rows={2} 
                      name="message"
                      className="w-full bg-transparent border-b border-brand-cream/10 py-3 focus:border-brand-bronze outline-none transition-all font-display italic text-xl resize-none"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-6 bg-brand-bronze text-brand-charcoal font-bold uppercase tracking-[0.3em] text-xs hover:bg-brand-forest hover:text-brand-cream transition-all duration-500 shadow-2xl flex items-center justify-center gap-3"
                  >
                    Send Reservation request
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-charcoal pt-32 pb-12 border-t border-brand-bronze/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-20 mb-24">
            <div>
              <h1 className="text-3xl font-display font-medium mb-4 flex items-center gap-2">
                 <div className="w-8 h-8 rounded-full border border-brand-bronze/50 flex items-center justify-center text-[10px] font-sans text-brand-bronze">DZ</div>
                 Dawat-e-Zouq
              </h1>
              <p className="text-brand-cream/40 text-sm leading-relaxed max-w-xs"> Gulberg's premier destination for traditional Pakistani gastronomy and artisanal flavors.</p>
            </div>
            
            <div className="flex gap-20">
              <div className="space-y-4">
                <h5 className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-40 mb-6">Explore</h5>
                <ul className="space-y-3">
                  {navLinks.map(link => (
                    <li key={link.name}><a href={link.href} className="text-sm font-medium hover:text-brand-bronze transition-colors opacity-80">{link.name}</a></li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4">
                <h5 className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-40 mb-6">Social</h5>
                <ul className="space-y-3">
                  <li><a href="#" className="text-sm font-medium hover:text-brand-bronze transition-colors opacity-80 decoration-brand-bronze/30">Instagram</a></li>
                  <li><a href="#" className="text-sm font-medium hover:text-brand-bronze transition-colors opacity-80 underline-offset-4">Facebook</a></li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col items-center md:items-end justify-center h-full">
               <div className="w-24 h-24 border border-brand-bronze/10 flex items-center justify-center">
                  <div className="w-16 h-16 border border-brand-bronze/30 flex items-center justify-center text-xs italic font-display text-brand-bronze">Zouq</div>
               </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-brand-cream/5 text-[9px] text-brand-cream/20 uppercase tracking-[0.4em] font-bold">
            <p>© 2025 Dawat-e-Zouq Gulberg. All Rights Reserved.</p>
            <div className="flex space-x-12">
              <a href="#" className="hover:text-brand-bronze transition-colors">Privacy</a>
              <a href="#" className="hover:text-brand-bronze transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a 
        href="https://wa.me/923235460345"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#075E54] text-brand-cream rounded-full flex items-center justify-center shadow-2xl cursor-pointer border border-brand-bronze/20"
      >
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute inset-0 bg-[#075E54] rounded-full opacity-30"
        ></motion.div>
        <MessageCircle className="w-6 h-6 relative z-10" />
      </motion.a>
    </div>
  );
}
