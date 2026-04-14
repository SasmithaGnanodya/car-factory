import React, { useState, useEffect, useRef } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/src/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'motion/react';
import { gsap } from 'gsap';
import { Badge } from '@/components/ui/badge';

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const infoRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-hero-content', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power4.out'
      });

      gsap.from('.contact-info-card', {
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: infoRef.current,
          start: 'top 80%'
        }
      });

      gsap.from(formRef.current, {
        x: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: formRef.current,
          start: 'top 80%'
        }
      });
    });

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const inquiryData = {
      type: 'General',
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      message: formData.get('message'),
      createdAt: serverTimestamp(),
    };

    try {
      await addDoc(collection(db, 'inquiries'), inquiryData);
      setSubmitted(true);
      toast.success('Message sent successfully!');
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-950">
      {/* Fixed Background */}
      <div className="fixed inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&q=80&w=1920" 
          alt="Background"
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-transparent to-slate-950/90" />
      </div>

      <div className="relative z-10">
        {/* Hero */}
        <section className="relative text-white py-40 overflow-hidden">
          <div className="container mx-auto px-6 text-center relative z-10 contact-hero-content">
            <Badge variant="outline" className="mb-8 px-4 py-1 rounded-full border-white/10 text-slate-400 font-black tracking-[0.3em] uppercase text-[9px]">
              Direct Access
            </Badge>
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-10 uppercase leading-[0.85]">GET IN <br /><span className="text-slate-500">TOUCH</span></h1>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium tracking-wide">
              Dedicated support for those who value precision and excellence.
            </p>
          </div>
        </section>

        <section className="py-32">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-24">
              {/* Contact Info */}
              <div ref={infoRef} className="lg:col-span-1 space-y-16">
                <div className="space-y-12">
                  <h2 className="text-5xl md:text-6xl font-black tracking-tighter uppercase leading-none text-white">CONTACT <br /><span className="text-slate-500">DETAILS</span></h2>
                  <div className="space-y-6">
                    {[
                      { icon: <Phone className="w-6 h-6" />, label: 'Direct', value: '01234 567 890' },
                      { icon: <Mail className="w-6 h-6" />, label: 'Inquiries', value: 'info@mcmotors.com' },
                      { icon: <MapPin className="w-6 h-6" />, label: 'Showroom', value: '123 Dealership Road, London' }
                    ].map((item, i) => (
                      <div key={i} className="contact-info-card flex items-start gap-6 p-8 rounded-[2rem] glass-dark border border-white/10">
                        <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white shrink-0 shadow-sm border border-white/10">
                          {item.icon}
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{item.label}</p>
                          <p className="text-lg font-black text-white leading-tight">{item.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="contact-info-card p-10 rounded-[2.5rem] glass-dark text-white space-y-10 border border-white/10">
                  <h3 className="text-2xl font-black flex items-center gap-4 tracking-tight uppercase">
                    <Clock className="w-6 h-6 text-slate-500" />
                    Hours
                  </h3>
                  <ul className="space-y-6">
                    <li className="flex justify-between items-center pb-4 border-b border-white/5">
                      <span className="text-slate-500 font-bold text-xs uppercase tracking-widest">Mon - Fri</span>
                      <span className="font-black text-lg">09:00 - 18:00</span>
                    </li>
                    <li className="flex justify-between items-center pb-4 border-b border-white/5">
                      <span className="text-slate-500 font-bold text-xs uppercase tracking-widest">Saturday</span>
                      <span className="font-black text-lg">10:00 - 16:00</span>
                    </li>
                    <li className="flex justify-between items-center">
                      <span className="text-slate-500 font-bold text-xs uppercase tracking-widest">Sunday</span>
                      <span className="font-black text-lg text-slate-700 uppercase tracking-widest">Closed</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Contact Form */}
              <div ref={formRef} className="lg:col-span-2">
                <div className="glass-dark border border-white/10 rounded-[3rem] p-10 md:p-16 shadow-2xl relative overflow-hidden">
                  {submitted ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-20 space-y-10"
                    >
                      <div className="w-24 h-24 bg-white/5 text-white rounded-full flex items-center justify-center mx-auto shadow-inner border border-white/10">
                        <CheckCircle2 className="w-12 h-12" />
                      </div>
                      <div className="space-y-6">
                        <h2 className="text-4xl font-black tracking-tighter uppercase text-white">TRANSMITTED</h2>
                        <p className="text-slate-400 max-w-xs mx-auto leading-relaxed text-lg font-medium">
                          Your message has been received. Our team will respond shortly.
                        </p>
                      </div>
                      <Button onClick={() => setSubmitted(false)} variant="outline" className="h-14 rounded-full px-10 font-black text-xs uppercase tracking-widest border-white/10 text-white hover:bg-white/5">
                        New Inquiry
                      </Button>
                    </motion.div>
                  ) : (
                    <>
                      <div className="mb-16 relative z-10">
                        <h2 className="text-4xl font-black tracking-tighter mb-4 uppercase text-white">INQUIRY</h2>
                        <p className="text-slate-400 text-lg font-medium">Please provide your details below.</p>
                      </div>
                      <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-3">
                            <Label htmlFor="name" className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Name</Label>
                            <Input id="name" name="name" placeholder="John Doe" required className="h-14 rounded-xl bg-white/5 border-white/10 focus-visible:ring-primary/20 text-lg font-bold text-white placeholder:text-slate-600" />
                          </div>
                          <div className="space-y-3">
                            <Label htmlFor="email" className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Email</Label>
                            <Input id="email" name="email" type="email" placeholder="john@example.com" required className="h-14 rounded-xl bg-white/5 border-white/10 focus-visible:ring-primary/20 text-lg font-bold text-white placeholder:text-slate-600" />
                          </div>
                        </div>
                        <div className="space-y-3">
                          <Label htmlFor="phone" className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Phone (Optional)</Label>
                          <Input id="phone" name="phone" placeholder="07123 456 789" className="h-14 rounded-xl bg-white/5 border-white/10 focus-visible:ring-primary/20 text-lg font-bold text-white placeholder:text-slate-600" />
                        </div>
                        <div className="space-y-3">
                          <Label htmlFor="message" className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Message</Label>
                          <textarea 
                            id="message" 
                            name="message" 
                            rows={6}
                            className="flex min-h-[160px] w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-6 text-lg font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 placeholder:text-slate-600 text-white"
                            placeholder="How can we assist you?"
                            required
                          />
                        </div>
                        <Button type="submit" className="w-full h-16 rounded-2xl text-xs font-black uppercase tracking-widest transition-all duration-500 bg-white text-slate-950 hover:bg-primary hover:text-white" disabled={loading}>
                          {loading ? 'Sending...' : (
                            <span className="flex items-center gap-3">
                              Send Message
                              <Send className="h-4 w-4" />
                            </span>
                          )}
                        </Button>
                      </form>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Placeholder */}
        <section className="h-[500px] w-full relative overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1920" 
              alt="Map"
              className="w-full h-full object-cover grayscale opacity-20"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <div className="glass-dark p-12 rounded-[3rem] shadow-2xl text-center max-w-sm border border-white/10">
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-white mx-auto mb-8 border border-white/10">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black mb-4 tracking-tight uppercase text-white">Showroom</h3>
              <p className="text-slate-400 font-bold text-lg mb-10 leading-relaxed">123 Dealership Road, London</p>
              <Button variant="outline" className="rounded-full px-10 h-12 text-[10px] font-black uppercase tracking-widest border-white/10 text-white hover:bg-white/5">Directions</Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
