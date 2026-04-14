import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { collection, query, where, limit, onSnapshot } from 'firebase/firestore';
import { db } from '@/src/firebase';
import { Vehicle } from '@/src/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Car, ShieldCheck, Clock, Settings, ArrowRight, Star, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const [featuredVehicles, setFeaturedVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const heroRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const carsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = query(
      collection(db, 'vehicles'),
      where('featured', '==', true),
      limit(3)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const vehicles = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Vehicle[];
      setFeaturedVehicles(vehicles);
      setLoading(false);
    }, () => {
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animation
      gsap.from('.hero-title', {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        delay: 0.2
      });
      gsap.from('.hero-text', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        delay: 0.4
      });
      gsap.from('.hero-btns', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        delay: 0.6
      });

      // Features Scroll Animation
      gsap.from('.feature-card', {
        scrollTrigger: {
          trigger: featuresRef.current,
          start: 'top 80%',
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
      });

      // Cars Scroll Animation
      gsap.from('.car-card', {
        scrollTrigger: {
          trigger: carsRef.current,
          start: 'top 80%',
        },
        scale: 0.9,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'back.out(1.7)'
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="flex flex-col relative overflow-hidden bg-slate-950">
      {/* Fixed Background */}
      <div className="fixed inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1920" 
          alt="Background"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-transparent to-slate-950/90" />
      </div>

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="container relative z-10 mx-auto px-6 text-center text-white">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-[10px] font-black mb-8 hero-text uppercase tracking-[0.3em]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span>Excellence in Motion</span>
          </motion.div>
          <h1 className="text-7xl md:text-[11rem] font-black tracking-tighter mb-8 hero-title leading-[0.8] uppercase">
            THE NEW <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20">STANDARD</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto hero-text font-medium leading-relaxed tracking-wide">
            Curating the world's finest automotive experiences. <br className="hidden md:block" />
            Uncompromising quality, unparalleled service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center hero-btns">
            <Button size="lg" asChild className="text-xs px-10 h-14 rounded-full bg-white text-slate-950 hover:bg-slate-200 transition-all duration-500 font-black uppercase tracking-widest">
              <Link to="/used-cars">View Inventory</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-xs px-10 h-14 rounded-full border-white/20 hover:bg-white/10 text-white transition-all duration-500 font-black uppercase tracking-widest">
              <Link to="/service">Book Service</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Content Wrapper */}
      <div className="relative z-20">
        {/* Bento Features Section */}
        <section ref={featuresRef} className="py-32 container mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 uppercase text-white">ENGINEERED <br /><span className="text-slate-500">FOR YOU</span></h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg font-medium leading-relaxed">A structured approach to automotive luxury.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="feature-card col-span-1 md:col-span-2 glass-dark rounded-[2.5rem] p-12 border border-white/10 shadow-sm hover:shadow-2xl transition-all duration-500 group">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-white mb-8 group-hover:bg-white group-hover:text-slate-950 transition-all duration-500">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-4xl font-black mb-6 tracking-tight uppercase text-white">Certified Selection</h3>
              <p className="text-slate-400 leading-relaxed text-lg font-medium max-w-md">Every vehicle in our collection undergoes a rigorous multi-point inspection by our master technicians.</p>
            </div>
            
            <div className="feature-card glass-dark rounded-[2.5rem] p-12 text-white shadow-xl hover:shadow-2xl transition-all duration-500 group border border-white/10">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-8 group-hover:bg-primary transition-all duration-500">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-4xl font-black mb-6 tracking-tight uppercase">24/7 Support</h3>
              <p className="text-slate-400 leading-relaxed text-lg font-medium">Dedicated assistance for all your automotive needs, anytime, anywhere.</p>
            </div>

            <div className="feature-card glass-dark rounded-[2.5rem] p-12 border border-white/10 shadow-sm hover:shadow-2xl transition-all duration-500 group">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-all duration-500 shadow-sm">
                <Settings className="w-8 h-8" />
              </div>
              <h3 className="text-4xl font-black mb-6 tracking-tight uppercase text-white">Precision Care</h3>
              <p className="text-slate-400 leading-relaxed text-lg font-medium">State-of-the-art maintenance facilities designed for high-performance vehicles.</p>
            </div>

            <div className="feature-card col-span-1 md:col-span-2 bg-primary rounded-[2.5rem] p-12 text-white shadow-xl hover:shadow-2xl transition-all duration-500 group relative overflow-hidden">
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-white mb-8">
                  <ArrowRight className="w-8 h-8" />
                </div>
                <h3 className="text-4xl font-black mb-6 tracking-tight uppercase">Bespoke Solutions</h3>
                <p className="text-white/80 leading-relaxed text-lg font-medium max-w-md">Tailored financing and logistics plans designed to fit your unique lifestyle and requirements.</p>
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mt-20 -mr-20" />
            </div>
          </div>
        </section>

        {/* Featured Cars Preview */}
        <section ref={carsRef} className="py-32">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
              <div>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-white">THE <br /><span className="text-slate-500">COLLECTION</span></h2>
              </div>
              <Button variant="ghost" size="lg" asChild className="rounded-full px-8 h-14 font-black text-white hover:bg-white/5 transition-all duration-300 uppercase tracking-widest text-xs">
                <Link to="/used-cars" className="flex items-center gap-2">
                  Explore All <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {loading ? (
                [1, 2, 3].map(i => (
                  <div key={i} className="h-[30rem] rounded-[2rem] bg-white/5 animate-pulse" />
                ))
              ) : featuredVehicles.length > 0 ? (
                featuredVehicles.map((car) => (
                  <div 
                    key={car.id}
                    className="car-card group rounded-[2rem] glass-dark shadow-sm overflow-hidden flex flex-col hover:shadow-2xl transition-all duration-500 border border-white/10"
                  >
                    <div className="aspect-[16/10] relative overflow-hidden">
                      <img 
                        src={car.images[0]} 
                        alt={`${car.make} ${car.model}`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-6 left-6">
                        <Badge className="bg-black/60 backdrop-blur-md text-white font-black px-4 py-1.5 rounded-full text-[9px] uppercase tracking-widest border-white/10">{car.year}</Badge>
                      </div>
                    </div>
                    <div className="p-8 flex-grow flex flex-col">
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <h3 className="text-2xl font-black tracking-tight uppercase leading-none mb-2 text-white">{car.make}</h3>
                          <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">{car.model}</p>
                        </div>
                        <p className="text-xl font-black text-white">£{car.price.toLocaleString()}</p>
                      </div>
                      <div className="flex gap-4 mb-8">
                        <div className="text-[9px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
                          <div className="w-1 h-1 rounded-full bg-slate-700" />
                          {car.transmission}
                        </div>
                        <div className="text-[9px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
                          <div className="w-1 h-1 rounded-full bg-slate-700" />
                          {car.fuelType}
                        </div>
                      </div>
                      <Button className="w-full mt-auto h-12 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 bg-white text-slate-950 hover:bg-primary hover:text-white" variant="default" asChild>
                        <Link to={`/vehicle/${car.id}`}>Details</Link>
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-24 glass-dark rounded-[2rem] border border-dashed border-white/10">
                  <p className="text-slate-500 font-black text-xl mb-8 uppercase tracking-widest">Inventory Updating</p>
                  <Button size="lg" asChild className="rounded-full px-10 h-14 font-black shadow-sm bg-white text-slate-950 hover:bg-slate-200">
                    <Link to="/used-cars">Browse Stock</Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 text-center container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-6xl md:text-9xl font-black tracking-tighter mb-10 uppercase leading-[0.85] text-white">START YOUR <br /><span className="text-slate-500">JOURNEY</span></h2>
            <p className="text-lg md:text-xl text-slate-400 mb-12 font-medium leading-relaxed tracking-wide">
              Experience the pinnacle of automotive service and selection.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="text-xs px-12 h-16 rounded-full bg-white text-slate-950 hover:bg-slate-200 transition-all duration-500 font-black uppercase tracking-widest">
                <Link to="/used-cars">Browse Stock</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-xs px-12 h-16 rounded-full border-white/10 text-white hover:bg-white/5 transition-all duration-500 font-black uppercase tracking-widest">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
