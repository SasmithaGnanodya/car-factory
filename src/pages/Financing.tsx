import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Info, Calculator, Percent, Calendar, Wallet, ShieldCheck, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { Badge } from '@/components/ui/badge';

const Financing = () => {
  const productsRef = useRef<HTMLDivElement>(null);
  const benefitsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.finance-hero-content', {
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out'
      });

      gsap.from('.finance-card', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: productsRef.current,
          start: 'top 80%'
        }
      });

      gsap.from('.benefit-item', {
        scale: 0.9,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: benefitsRef.current,
          start: 'top 85%'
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
          src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1920" 
          alt="Background"
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-transparent to-slate-950/90" />
      </div>

      <div className="relative z-10">
        {/* Hero */}
        <section className="text-white py-40 relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10 finance-hero-content">
            <div className="max-w-5xl">
              <Badge variant="outline" className="mb-10 px-4 py-1 rounded-full border-white/10 text-slate-400 font-black tracking-[0.3em] uppercase text-[9px]">
                Financial Solutions
              </Badge>
              <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-10 leading-[0.85] uppercase">
                TAILORED <br /><span className="text-slate-500">CAPITAL</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-400 mb-16 max-w-2xl leading-relaxed font-medium tracking-wide">
                Sophisticated financing options designed for your unique lifestyle and requirements.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="h-14 px-10 rounded-full text-xs font-black uppercase tracking-widest bg-white text-slate-950 hover:bg-slate-200 transition-all duration-500">
                  Apply Now
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-10 rounded-full text-xs font-black uppercase tracking-widest border-white/20 text-white hover:bg-white/10 transition-all duration-500">
                  Calculator
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Finance Options */}
        <section ref={productsRef} className="py-32">
          <div className="container mx-auto px-6">
            <div className="text-center mb-24">
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 uppercase text-white">FINANCE <br /><span className="text-slate-500">PRODUCTS</span></h2>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg font-medium leading-relaxed">
                Structured plans for uncompromising acquisition.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="finance-card group glass-dark rounded-[3rem] p-12 border border-white/10 hover:shadow-2xl transition-all duration-500 flex flex-col">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-white mb-10 group-hover:bg-white group-hover:text-slate-950 transition-all duration-500 border border-white/10">
                  <Percent className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-black mb-6 tracking-tight uppercase text-white">Hire Purchase</h3>
                <p className="text-slate-400 text-lg font-medium leading-relaxed mb-10 flex-grow">
                  A classic path to ownership with fixed monthly installments and no mileage restrictions.
                </p>
                <ul className="space-y-4 mb-12">
                  {['Fixed monthly payments', 'No mileage restrictions', 'Full ownership at term end'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 font-bold text-slate-500 text-[10px] uppercase tracking-widest">
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full h-14 rounded-xl font-black text-[10px] uppercase tracking-widest border-white/10 text-white hover:bg-white/5">Details</Button>
              </div>

              <div className="finance-card group glass-dark text-white rounded-[3rem] p-12 hover:shadow-2xl transition-all duration-500 flex flex-col border border-white/10">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-10 group-hover:bg-white group-hover:text-slate-950 transition-all duration-500">
                  <Calendar className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-black mb-6 tracking-tight uppercase">Contract Purchase</h3>
                <p className="text-slate-400 text-lg font-medium leading-relaxed mb-10 flex-grow">
                  Optimized monthly payments with the flexibility to upgrade your vehicle every few years.
                </p>
                <ul className="space-y-4 mb-12">
                  {['Optimized installments', 'Upgrade flexibility', 'Guaranteed future value'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 font-bold text-slate-500 text-[10px] uppercase tracking-widest">
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button className="w-full h-14 rounded-xl font-black text-[10px] uppercase tracking-widest bg-white text-slate-950 hover:bg-primary hover:text-white transition-all">Details</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section ref={benefitsRef} className="py-32 relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
              {[
                { icon: <Calculator className="w-8 h-8" />, title: 'Instant Quotes', desc: 'Real-time calculations for your specific budget.' },
                { icon: <ShieldCheck className="w-8 h-8" />, title: 'Secure', desc: 'Encrypted processing of your financial data.' },
                { icon: <Wallet className="w-8 h-8" />, title: 'Competitive', desc: 'Access to the market\'s leading interest rates.' },
                { icon: <Star className="w-8 h-8" />, title: 'Expertise', desc: 'Dedicated specialists to guide your acquisition.' }
              ].map((benefit, i) => (
                <div key={i} className="benefit-item text-center space-y-6 group">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto text-white shadow-sm group-hover:bg-white group-hover:text-slate-950 transition-all duration-500 border border-white/10">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-black tracking-tight uppercase text-white">{benefit.title}</h3>
                  <p className="text-slate-500 text-lg font-medium leading-relaxed max-w-[200px] mx-auto">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ/CTA */}
        <section className="py-32">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="glass-dark rounded-[4rem] p-16 md:p-24 text-center text-white relative overflow-hidden shadow-2xl border border-white/10">
              <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-10 uppercase leading-[0.9]">BEGIN YOUR <br /><span className="text-slate-500">ACQUISITION</span></h2>
              <p className="text-lg md:text-xl text-slate-400 mb-16 max-w-2xl mx-auto leading-relaxed font-medium tracking-wide">
                Our streamlined application process is designed for efficiency and discretion.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="h-16 px-12 rounded-full text-xs font-black uppercase tracking-widest bg-white text-slate-950 hover:bg-primary hover:text-white transition-all duration-500">
                  Start Application
                </Button>
                <Button size="lg" variant="outline" asChild className="h-16 px-12 rounded-full text-xs font-black uppercase tracking-widest border-white/10 text-white hover:bg-white/5 transition-all duration-500">
                  <Link to="/contact">Consult Specialist</Link>
                </Button>
              </div>
              <div className="mt-20 pt-12 border-t border-white/5 max-w-3xl mx-auto">
                <p className="text-[10px] text-slate-700 leading-relaxed font-bold uppercase tracking-[0.2em]">
                  MC MOTORS is a credit broker and not a lender. Authorized and regulated by the Financial Conduct Authority.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Financing;
