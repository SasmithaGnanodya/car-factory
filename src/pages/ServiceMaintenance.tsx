import React, { useState, useEffect, useRef } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '@/src/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { CalendarIcon, CheckCircle2, Clock, ShieldCheck, Wrench, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { motion } from 'motion/react';
import { gsap } from 'gsap';
import { Badge } from '@/components/ui/badge';

const ServiceMaintenance = () => {
  const [date, setDate] = useState<Date>();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-hero-content', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power4.out'
      });
      
      gsap.from('.info-item', {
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
    if (!date) {
      toast.error('Please select a preferred date');
      return;
    }

    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    const bookingData = {
      userId: auth.currentUser?.uid || null,
      customerName: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      vehicleReg: formData.get('reg'),
      serviceType: formData.get('serviceType'),
      preferredDate: format(date, 'yyyy-MM-dd'),
      message: formData.get('message'),
      status: 'Pending',
      createdAt: serverTimestamp(),
    };

    try {
      await addDoc(collection(db, 'bookings'), bookingData);
      setSubmitted(true);
      toast.success('Booking request sent successfully!');
    } catch (error) {
      toast.error('Failed to send booking request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="container mx-auto px-6 py-40 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-xl mx-auto space-y-10 glass p-16 rounded-[4rem] shadow-3xl shadow-slate-200"
        >
          <div className="w-28 h-28 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-14 h-14" />
          </div>
          <div className="space-y-6">
            <h1 className="text-5xl font-black tracking-tighter">Booking Received!</h1>
            <p className="text-slate-500 text-xl font-medium leading-relaxed">
              Thank you for choosing MC MOTORS. A member of our team will contact you shortly to confirm your appointment.
            </p>
          </div>
          <Button onClick={() => setSubmitted(false)} variant="outline" className="w-full h-16 rounded-3xl text-xl font-black shadow-xl shadow-slate-200/50">
            Book Another Service
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-950">
      {/* Fixed Background */}
      <div className="fixed inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=1920" 
          alt="Background"
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-transparent to-slate-950/90" />
      </div>

      <div className="relative z-10">
        {/* Hero */}
        <section className="relative py-40 overflow-hidden">
          <div className="container mx-auto px-6 text-center relative z-10 service-hero-content text-white">
            <Badge variant="outline" className="mb-8 px-4 py-1 rounded-full border-white/10 text-slate-400 font-black tracking-[0.3em] uppercase text-[9px]">
              Precision Engineering
            </Badge>
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-10 uppercase leading-[0.85]">SERVICE & <br /><span className="text-slate-500">CARE</span></h1>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium tracking-wide">
              Professional automotive maintenance for those who demand excellence.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-6 py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
            {/* Info Side */}
            <div ref={infoRef} className="space-y-20">
              <div className="space-y-12">
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none text-white">THE <br /><span className="text-slate-500">DIFFERENCE</span></h2>
                <div className="space-y-12">
                  {[
                    { icon: <Wrench className="w-8 h-8" />, title: 'Master Technicians', desc: 'Highly trained specialists with decades of combined experience.' },
                    { icon: <ShieldCheck className="w-8 h-8" />, title: 'Premium Parts', desc: 'We use only genuine or high-performance components for every service.' },
                    { icon: <Clock className="w-8 h-8" />, title: 'Efficient Service', desc: 'Minimizing downtime while maintaining uncompromising quality standards.' }
                  ].map((item, i) => (
                    <div key={i} className="info-item flex gap-8 group">
                      <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-white group-hover:bg-white group-hover:text-slate-950 transition-all duration-500 border border-white/10">
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="font-black text-2xl mb-3 tracking-tight uppercase text-white">{item.title}</h3>
                        <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-md">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-dark p-12 rounded-[2.5rem] space-y-10 border border-white/10">
                <div className="flex items-center gap-4">
                  <Star className="w-6 h-6 text-white fill-white" />
                  <h3 className="text-2xl font-black tracking-tight uppercase text-white">Core Capabilities</h3>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-slate-700" /> Full Servicing</li>
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-slate-700" /> MOT Testing</li>
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-slate-700" /> Brake Systems</li>
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-slate-700" /> Diagnostics</li>
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-slate-700" /> Suspension</li>
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-slate-700" /> Performance</li>
                </ul>
              </div>
            </div>

            {/* Form Side */}
            <div ref={formRef} className="glass-dark border border-white/10 rounded-[3rem] p-10 md:p-16 shadow-2xl relative overflow-hidden">
              <div className="mb-14 relative z-10">
                <h2 className="text-4xl font-black tracking-tighter mb-4 uppercase text-white">RESERVATION</h2>
                <p className="text-slate-500 text-lg font-medium">Request your service appointment below.</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="name" className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Name</Label>
                    <Input id="name" name="name" placeholder="John Doe" required className="h-14 rounded-xl bg-white/5 border-white/10 focus-visible:ring-primary/10 text-lg font-bold text-white placeholder:text-slate-600" />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="email" className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Email</Label>
                    <Input id="email" name="email" type="email" placeholder="john@example.com" required className="h-14 rounded-xl bg-white/5 border-white/10 focus-visible:ring-primary/10 text-lg font-bold text-white placeholder:text-slate-600" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="phone" className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Phone</Label>
                    <Input id="phone" name="phone" placeholder="07123 456 789" required className="h-14 rounded-xl bg-white/5 border-white/10 focus-visible:ring-primary/10 text-lg font-bold text-white placeholder:text-slate-600" />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="reg" className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Registration</Label>
                    <Input id="reg" name="reg" placeholder="AB12 CDE" required className="h-14 rounded-xl bg-white/5 border-white/10 focus-visible:ring-primary/10 uppercase text-lg font-bold text-white placeholder:text-slate-600" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="serviceType" className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Service</Label>
                    <Select name="serviceType" required>
                      <SelectTrigger className="h-14 rounded-xl bg-white/5 border-white/10 focus-visible:ring-primary/10 text-lg font-bold text-white">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl border-white/10 bg-slate-900 shadow-xl p-2 text-white">
                        <SelectItem value="Full Service" className="rounded-lg font-bold py-3 hover:bg-white/5">Full Service</SelectItem>
                        <SelectItem value="Interim Service" className="rounded-lg font-bold py-3 hover:bg-white/5">Interim Service</SelectItem>
                        <SelectItem value="MOT" className="rounded-lg font-bold py-3 hover:bg-white/5">MOT</SelectItem>
                        <SelectItem value="Repair" className="rounded-lg font-bold py-3 hover:bg-white/5">Repair</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Date</Label>
                    <Popover>
                      <PopoverTrigger asChild nativeButton>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full h-14 rounded-xl bg-white/5 border-white/10 justify-start text-left font-bold text-lg hover:bg-white/10 text-white",
                            !date && "text-slate-600"
                          )}
                        >
                          <CalendarIcon className="mr-3 h-5 w-5 text-slate-600" />
                          {date ? format(date, "PPP") : <span>Pick a date</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 rounded-3xl border-white/10 bg-slate-900 shadow-2xl overflow-hidden">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          initialFocus
                          disabled={(date) => date < new Date()}
                          className="p-4 text-white"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="message" className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Notes (Optional)</Label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows={4}
                    className="flex min-h-[120px] w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-6 text-lg font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/10 placeholder:text-slate-600 text-white"
                    placeholder="Additional details..."
                  />
                </div>

                <Button type="submit" className="w-full h-16 rounded-2xl text-xs font-black uppercase tracking-widest transition-all duration-500 bg-white text-slate-950 hover:bg-primary hover:text-white" disabled={loading}>
                  {loading ? 'Processing...' : 'Request Appointment'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceMaintenance;
