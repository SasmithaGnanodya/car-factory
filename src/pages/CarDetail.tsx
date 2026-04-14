import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/src/firebase';
import { Vehicle } from '@/src/types';
import { handleFirestoreError, OperationType } from '@/src/lib/firebase-utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ChevronLeft, 
  ChevronRight, 
  ArrowLeft, 
  Gauge, 
  Fuel, 
  Settings2, 
  Calendar, 
  Palette, 
  CarFront,
  CheckCircle2,
  Phone,
  Mail,
  Share2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const CarDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchVehicle = async () => {
      if (!id) return;
      try {
        const docRef = doc(db, 'vehicles', id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setVehicle({ id: docSnap.id, ...docSnap.data() } as Vehicle);
        } else {
          toast.error('Vehicle not found');
          navigate('/used-cars');
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, `vehicles/${id}`);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicle();
  }, [id, navigate]);

  const nextImage = () => {
    if (!vehicle) return;
    setActiveImage((prev) => (prev + 1) % vehicle.images.length);
  };

  const prevImage = () => {
    if (!vehicle) return;
    setActiveImage((prev) => (prev - 1 + vehicle.images.length) % vehicle.images.length);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background pt-32 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-400 font-black uppercase tracking-widest text-[10px]">Loading Excellence...</p>
        </div>
      </div>
    );
  }

  if (!vehicle) return null;

  const specs = [
    { icon: Calendar, label: 'Year', value: vehicle.year },
    { icon: Gauge, label: 'Mileage', value: `${vehicle.mileage.toLocaleString()} miles` },
    { icon: Fuel, label: 'Fuel Type', value: vehicle.fuelType },
    { icon: Settings2, label: 'Transmission', value: vehicle.transmission },
    { icon: Palette, label: 'Color', value: vehicle.color },
    { icon: CarFront, label: 'Body Type', value: vehicle.bodyType },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-950">
      {/* Fixed Background */}
      <div className="fixed inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1920" 
          alt="Background"
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-transparent to-slate-950/90" />
      </div>

      <div className="relative z-10 container mx-auto px-6 pt-32 pb-20">
        {/* Navigation Header */}
        <div className="flex items-center justify-between mb-12">
          <Button 
            variant="ghost" 
            asChild
            className="group rounded-full px-6 h-12 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white hover:bg-white/5"
          >
            <Link to="/used-cars" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              Back to Inventory
            </Link>
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" className="rounded-full border-white/10 text-white hover:bg-white/5">
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Column: Gallery */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative aspect-[16/10] rounded-[3rem] overflow-hidden bg-slate-100 border border-slate-100 shadow-2xl group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  src={vehicle.images[activeImage]}
                  alt={`${vehicle.make} ${vehicle.model}`}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>

              {vehicle.images.length > 1 && (
                <>
                  <button 
                    onClick={prevImage}
                    className="absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:text-slate-900"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button 
                    onClick={nextImage}
                    className="absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:text-slate-900"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}

              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
                {vehicle.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-500",
                      activeImage === i ? "w-8 bg-white" : "w-1.5 bg-white/40"
                    )}
                  />
                ))}
              </div>
            </div>

            {/* Thumbnail Grid */}
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-4">
              {vehicle.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={cn(
                    "aspect-square rounded-2xl overflow-hidden border-2 transition-all duration-300",
                    activeImage === i ? "border-primary scale-95" : "border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Details */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <Badge variant="outline" className="px-3 py-1 rounded-full border-white/10 text-slate-400 font-black tracking-[0.2em] uppercase text-[9px]">{vehicle.year}</Badge>
                {vehicle.featured && (
                  <Badge className="bg-primary text-white font-black px-3 py-1 rounded-full text-[8px] uppercase tracking-widest border-none">Featured</Badge>
                )}
              </div>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-2 leading-none text-white">
                {vehicle.make} <br />
                <span className="text-slate-500">{vehicle.model}</span>
              </h1>
              <p className="text-4xl font-black text-white mt-6">£{vehicle.price.toLocaleString()}</p>
            </div>

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-2 gap-4 mb-12">
              {specs.map((spec, i) => (
                <div key={i} className="p-6 rounded-[2rem] bg-white/5 border border-white/10 flex items-center gap-4 backdrop-blur-sm">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-500 shadow-sm">
                    <spec.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-0.5">{spec.label}</p>
                    <p className="text-sm font-black text-white uppercase tracking-tight">{spec.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="mb-12">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-6">Description</h3>
              <p className="text-slate-400 text-lg leading-relaxed font-medium">
                {vehicle.description || "No description provided for this vehicle. Please contact our sales team for more information."}
              </p>
            </div>

            {/* Features List */}
            <div className="mb-12">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-6">Key Features</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4">
                {['Premium Sound System', 'Adaptive Cruise Control', 'Heated Leather Seats', 'Panoramic Sunroof'].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    <span className="text-sm font-bold text-slate-300 uppercase tracking-tight">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-auto space-y-4">
              <Button className="w-full h-16 rounded-2xl text-xs font-black uppercase tracking-widest bg-white text-slate-900 hover:bg-primary hover:text-white shadow-xl shadow-white/5">
                Inquire Now
              </Button>
              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-14 rounded-2xl text-[10px] font-black uppercase tracking-widest border-white/10 text-white hover:bg-white/5 gap-2">
                  <Phone className="w-4 h-4" />
                  Call Sales
                </Button>
                <Button variant="outline" className="h-14 rounded-2xl text-[10px] font-black uppercase tracking-widest border-white/10 text-white hover:bg-white/5 gap-2">
                  <Mail className="w-4 h-4" />
                  Email Us
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetail;
