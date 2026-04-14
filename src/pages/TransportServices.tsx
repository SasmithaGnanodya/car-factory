import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Truck, ShieldCheck, Globe, Clock, MapPin, Phone, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { Badge } from '@/components/ui/badge';

const TransportServices = () => {
  const servicesRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.transport-hero-content', {
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out'
      });

      gsap.from('.transport-service-card', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: servicesRef.current,
          start: 'top 80%'
        }
      });

      gsap.from('.process-step', {
        x: -30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: processRef.current,
          start: 'top 80%'
        }
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-950">
      {/* Fixed Background */}
      <div className="fixed inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=1920" 
          alt="Background"
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-transparent to-slate-950/90" />
      </div>

      <div className="relative z-10">
        {/* Hero */}
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
          <div className="container relative z-10 mx-auto px-6 text-center text-white transport-hero-content">
            <Badge variant="outline" className="mb-10 px-4 py-1 rounded-full border-white/10 text-slate-400 font-black tracking-[0.3em] uppercase text-[9px]">
              Global Logistics
            </Badge>
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-10 leading-[0.85] uppercase">
              VEHICLE <br /><span className="text-slate-500">LOGISTICS</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-16 leading-relaxed font-medium tracking-wide">
              Seamless transportation solutions for the world's finest automobiles.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="h-14 px-10 rounded-full text-xs font-black uppercase tracking-widest bg-white text-slate-950 hover:bg-slate-200 transition-all duration-500">
                <Link to="/contact?subject=Transport">Request Quote</Link>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-10 rounded-full text-xs font-black uppercase tracking-widest border-white/20 text-white hover:bg-white/10 transition-all duration-500">
                Our Fleet
              </Button>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section ref={servicesRef} className="py-32">
          <div className="container mx-auto px-6">
            <div className="text-center mb-24">
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 uppercase text-white">CORE <br /><span className="text-slate-500">CAPABILITIES</span></h2>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg font-medium leading-relaxed">
                Structured logistics for every requirement.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Open Transport', desc: 'Efficient transportation for standard vehicles using our modern fleet.', icon: Truck },
                { title: 'Enclosed', desc: 'Maximum protection for luxury and high-value vehicles in secure trailers.', icon: ShieldCheck },
                { title: 'Nationwide', desc: 'Door-to-door delivery service covering the entire United Kingdom.', icon: MapPin },
                { title: 'International', desc: 'Global vehicle transport services with full customs handling.', icon: Globe },
                { title: 'Priority', desc: 'Time-critical transport for events and urgent transfers.', icon: Clock },
                { title: 'Corporate', desc: 'Comprehensive solutions for fleet movements and dealerships.', icon: Phone }
              ].map((service, index) => (
                <div
                  key={index}
                  className="transport-service-card group p-10 rounded-[2.5rem] border border-white/10 glass-dark hover:shadow-2xl transition-all duration-500 flex flex-col"
                >
                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-white mb-8 group-hover:bg-white group-hover:text-slate-950 transition-all duration-500 border border-white/10">
                    <service.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-black mb-4 tracking-tight uppercase text-white">{service.title}</h3>
                  <p className="text-slate-400 text-lg font-medium leading-relaxed mb-8 flex-grow">{service.desc}</p>
                  <Link to="/contact" className="inline-flex items-center text-slate-500 font-black text-[10px] uppercase tracking-widest hover:text-white transition-all">
                    Inquire <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section ref={processRef} className="py-32 overflow-hidden relative">
          <div className="container mx-auto px-6 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-24">
              <div className="lg:w-1/2">
                <img 
                  src="https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?auto=format&fit=crop&q=80&w=800" 
                  alt="Transport Process"
                  className="rounded-[3rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000 border border-white/10"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="lg:w-1/2 space-y-16">
                <div className="space-y-6">
                  <Badge variant="outline" className="px-4 py-1 rounded-full border-white/10 text-slate-500 font-black tracking-[0.3em] uppercase text-[9px]">The Workflow</Badge>
                  <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none text-white">HOW WE <br /><span className="text-slate-500">OPERATE</span></h2>
                </div>
                <div className="space-y-10">
                  {[
                    { step: '01', title: 'Consultation', desc: 'Detailed assessment of your vehicle and logistics requirements.' },
                    { step: '02', title: 'Scheduling', desc: 'Precise coordination of pickup and delivery windows.' },
                    { step: '03', title: 'Transit', desc: 'Monitored transportation with real-time updates.' },
                    { step: '04', title: 'Handover', desc: 'Secure delivery and final inspection at your destination.' }
                  ].map((item, idx) => (
                    <div key={idx} className="process-step flex gap-8 group">
                      <div className="flex-shrink-0 text-4xl font-black text-slate-700 group-hover:text-white transition-colors duration-500 leading-none">{item.step}</div>
                      <div>
                        <h3 className="font-black text-xl mb-2 tracking-tight uppercase text-white">{item.title}</h3>
                        <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-md">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button size="lg" asChild className="h-16 px-12 rounded-full text-xs font-black uppercase tracking-widest bg-white text-slate-950 hover:bg-primary hover:text-white transition-all duration-500 shadow-lg">
                  <Link to="/contact">Start Journey</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default TransportServices;
