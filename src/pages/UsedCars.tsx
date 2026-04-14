import React, { useState, useEffect, useRef } from 'react';
import { collection, query, onSnapshot, orderBy, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/src/firebase';
import { Vehicle } from '@/src/types';
import { handleFirestoreError, OperationType } from '@/src/lib/firebase-utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Filter, Car, Fuel, Gauge, Settings2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Badge } from '@/components/ui/badge';

gsap.registerPlugin(ScrollTrigger);
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

import { Link } from 'react-router-dom';

const UsedCars = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('All');
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = query(collection(db, 'vehicles'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const vehicleData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Vehicle[];
      setVehicles(vehicleData);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'vehicles');
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!loading && vehicles.length > 0) {
      // Clear existing triggers
      ScrollTrigger.getAll().forEach(t => t.kill());

      gsap.fromTo('.vehicle-card', 
        { 
          y: 100, 
          opacity: 0,
          scale: 0.9
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          stagger: 0.2,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );
    }
  }, [loading, vehicles, filterType]);

  const filteredVehicles = vehicles.filter(v => {
    const matchesSearch = `${v.make} ${v.model}`.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'All' || v.bodyType === filterType;
    return matchesSearch && matchesFilter;
  });

  const seedData = async () => {
    const sampleVehicles = [
      // SUV
      { 
        make: 'Land Rover', 
        model: 'Defender 110', 
        year: 2021, 
        price: 62000, 
        mileage: 22000, 
        fuelType: 'Diesel', 
        transmission: 'Automatic', 
        bodyType: 'SUV', 
        color: 'Pangea Green', 
        description: 'X-Dynamic HSE, adventure pack. Full service history, one owner from new. Immaculate condition throughout.', 
        images: [
          'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&q=80&w=1200',
          'https://images.unsplash.com/photo-1605559411148-d66521ff5390?auto=format&fit=crop&q=80&w=1200',
          'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200'
        ], 
        featured: true, 
        createdAt: serverTimestamp() 
      },
      { 
        make: 'Mercedes-Benz', 
        model: 'G63 AMG', 
        year: 2022, 
        price: 165000, 
        mileage: 4200, 
        fuelType: 'Petrol', 
        transmission: 'Automatic', 
        bodyType: 'SUV', 
        color: 'Obsidian Black', 
        description: 'Magno paint, night pack, rear entertainment. The ultimate luxury off-roader.', 
        images: [
          'https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80&w=1200',
          'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1200',
          'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1200'
        ], 
        featured: true, 
        createdAt: serverTimestamp() 
      },
      { make: 'Range Rover', model: 'Sport SVR', year: 2021, price: 82500, mileage: 18000, fuelType: 'Petrol', transmission: 'Automatic', bodyType: 'SUV', color: 'Estoril Blue', description: 'Carbon bonnet, performance seats.', images: ['https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=800'], featured: true, createdAt: serverTimestamp() },
      { make: 'BMW', model: 'X5 M Competition', year: 2023, price: 92000, mileage: 1500, fuelType: 'Petrol', transmission: 'Automatic', bodyType: 'SUV', color: 'Marina Bay Blue', description: 'Ultimate pack, sky lounge, Bowers & Wilkins.', images: ['https://images.unsplash.com/photo-1556122071-e404be7457cc?auto=format&fit=crop&q=80&w=800'], featured: false, createdAt: serverTimestamp() },
      { make: 'Audi', model: 'RS Q8', year: 2022, price: 105000, mileage: 6000, fuelType: 'Petrol', transmission: 'Automatic', bodyType: 'SUV', color: 'Java Green', description: 'Ceramic brakes, carbon exterior styling.', images: ['https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800'], featured: false, createdAt: serverTimestamp() },
      { make: 'Lamborghini', model: 'Urus', year: 2021, price: 215000, mileage: 8500, fuelType: 'Petrol', transmission: 'Automatic', bodyType: 'SUV', color: 'Giallo Auge', description: 'Full ADAS pack, 23" Taigete wheels.', images: ['https://images.unsplash.com/photo-1582639590011-f5a8416d1101?auto=format&fit=crop&q=80&w=800'], featured: true, createdAt: serverTimestamp() },

      // Sedan
      { make: 'BMW', model: 'M3 Competition', year: 2023, price: 78000, mileage: 1200, fuelType: 'Petrol', transmission: 'Automatic', bodyType: 'Sedan', color: 'Isle of Man Green', description: 'Pristine condition, full carbon pack.', images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800'], featured: true, createdAt: serverTimestamp() },
      { make: 'Tesla', model: 'Model 3', year: 2022, price: 35000, mileage: 15000, fuelType: 'Electric', transmission: 'Automatic', bodyType: 'Sedan', color: 'Pearl White', description: 'Long Range AWD, Autopilot included.', images: ['https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800'], featured: false, createdAt: serverTimestamp() },
      { make: 'Mercedes-Benz', model: 'S580 L', year: 2023, price: 115000, mileage: 500, fuelType: 'Hybrid', transmission: 'Automatic', bodyType: 'Sedan', color: 'Nautical Blue', description: 'Executive rear seat pack, 4D sound.', images: ['https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=800'], featured: true, createdAt: serverTimestamp() },
      { make: 'Audi', model: 'RS7 Sportback', year: 2022, price: 98000, mileage: 4500, fuelType: 'Petrol', transmission: 'Automatic', bodyType: 'Sedan', color: 'Sebring Black', description: 'Vorsprung edition, dynamic all-wheel steering.', images: ['https://images.unsplash.com/photo-1605515298946-d062f2e9da53?auto=format&fit=crop&q=80&w=800'], featured: false, createdAt: serverTimestamp() },
      { make: 'Porsche', model: 'Taycan Turbo S', year: 2022, price: 125000, mileage: 3200, fuelType: 'Electric', transmission: 'Automatic', bodyType: 'Sedan', color: 'Frozen Blue', description: 'Performance Battery Plus, mission E wheels.', images: ['https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&q=80&w=800'], featured: true, createdAt: serverTimestamp() },
      { make: 'Bentley', model: 'Flying Spur', year: 2021, price: 185000, mileage: 7000, fuelType: 'Petrol', transmission: 'Automatic', bodyType: 'Sedan', color: 'Beluga', description: 'Mulliner driving specification, rotating display.', images: ['https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800'], featured: false, createdAt: serverTimestamp() },

      // Hatchback
      { make: 'Volkswagen', model: 'Golf R', year: 2022, price: 42000, mileage: 5000, fuelType: 'Petrol', transmission: 'Automatic', bodyType: 'Hatchback', color: 'Lapiz Blue', description: 'Performance pack, Akrapovic exhaust.', images: ['https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800'], featured: false, createdAt: serverTimestamp() },
      { make: 'Mercedes-Benz', model: 'A45 S AMG', year: 2023, price: 58000, mileage: 1000, fuelType: 'Petrol', transmission: 'Automatic', bodyType: 'Hatchback', color: 'Mountain Grey Magno', description: 'AMG Aerodynamics package, premium plus.', images: ['https://images.unsplash.com/photo-1619330091138-ec1aaaf33c07?auto=format&fit=crop&q=80&w=800'], featured: true, createdAt: serverTimestamp() },
      { make: 'Audi', model: 'RS3 Sportback', year: 2022, price: 52000, mileage: 3800, fuelType: 'Petrol', transmission: 'Automatic', bodyType: 'Hatchback', color: 'Kyalami Green', description: 'RS Dynamic pack, top speed increase.', images: ['https://images.unsplash.com/photo-1610768764270-790fec18178b?auto=format&fit=crop&q=80&w=800'], featured: false, createdAt: serverTimestamp() },
      { make: 'Honda', model: 'Civic Type R', year: 2023, price: 48000, mileage: 800, fuelType: 'Petrol', transmission: 'Manual', bodyType: 'Hatchback', color: 'Championship White', description: 'FL5 model, lightweight forged wheels.', images: ['https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&q=80&w=800'], featured: true, createdAt: serverTimestamp() },
      { make: 'Toyota', model: 'GR Yaris', year: 2021, price: 34000, mileage: 9000, fuelType: 'Petrol', transmission: 'Manual', bodyType: 'Hatchback', color: 'Scarlet Flare', description: 'Circuit Pack, Torsen differentials.', images: ['https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=800'], featured: false, createdAt: serverTimestamp() },
      { make: 'BMW', model: 'M135i xDrive', year: 2022, price: 36500, mileage: 12000, fuelType: 'Petrol', transmission: 'Automatic', bodyType: 'Hatchback', color: 'Misano Blue', description: 'M Performance pack, pro navigation.', images: ['https://images.unsplash.com/photo-1619330091138-ec1aaaf33c07?auto=format&fit=crop&q=80&w=800'], featured: false, createdAt: serverTimestamp() },

      // Coupe
      { make: 'Porsche', model: '911 Carrera S', year: 2020, price: 95000, mileage: 8000, fuelType: 'Petrol', transmission: 'Automatic', bodyType: 'Coupe', color: 'Guards Red', description: 'Sport Chrono, PASM, Bose sound.', images: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800'], featured: true, createdAt: serverTimestamp() },
      { make: 'BMW', model: 'M4 Competition', year: 2022, price: 72000, mileage: 4500, fuelType: 'Petrol', transmission: 'Automatic', bodyType: 'Coupe', color: 'Sao Paulo Yellow', description: 'Carbon bucket seats, laser lights.', images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800'], featured: false, createdAt: serverTimestamp() },
      { make: 'Audi', model: 'R8 V10 Performance', year: 2021, price: 135000, mileage: 2800, fuelType: 'Petrol', transmission: 'Automatic', bodyType: 'Coupe', color: 'Kemora Grey', description: 'Quattro AWD, carbon interior trim.', images: ['https://images.unsplash.com/photo-1605559411148-d66521ff5390?auto=format&fit=crop&q=80&w=800'], featured: true, createdAt: serverTimestamp() },
      { make: 'Mercedes-Benz', model: 'AMG GT Black Series', year: 2022, price: 345000, mileage: 150, fuelType: 'Petrol', transmission: 'Automatic', bodyType: 'Coupe', color: 'Magma Beam', description: 'Track pack, full carbon aero.', images: ['https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800'], featured: true, createdAt: serverTimestamp() },
      { make: 'Aston Martin', model: 'Vantage', year: 2021, price: 108000, mileage: 6500, fuelType: 'Petrol', transmission: 'Automatic', bodyType: 'Coupe', color: 'China Grey', description: 'F1 Edition, aerodynamic styling.', images: ['https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=800'], featured: false, createdAt: serverTimestamp() },
      { make: 'Ferrari', model: 'Roma', year: 2022, price: 178000, mileage: 1200, fuelType: 'Petrol', transmission: 'Automatic', bodyType: 'Coupe', color: 'Rosso Corsa', description: 'Magneride suspension, passenger display.', images: ['https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800'], featured: true, createdAt: serverTimestamp() },

      // Estate
      { make: 'Audi', model: 'RS6 Avant', year: 2023, price: 89900, mileage: 3500, fuelType: 'Petrol', transmission: 'Automatic', bodyType: 'Estate', color: 'Nardo Grey', description: 'Vorsprung edition, carbon ceramic brakes.', images: ['https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&q=80&w=800'], featured: true, createdAt: serverTimestamp() },
      { make: 'BMW', model: 'M3 Touring', year: 2023, price: 84000, mileage: 800, fuelType: 'Petrol', transmission: 'Automatic', bodyType: 'Estate', color: 'Frozen Black', description: 'Ultimate pack, carbon exterior.', images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800'], featured: true, createdAt: serverTimestamp() },
      { make: 'Mercedes-Benz', model: 'E63 S Estate', year: 2022, price: 79500, mileage: 11000, fuelType: 'Petrol', transmission: 'Automatic', bodyType: 'Estate', color: 'Selenite Grey', description: 'Night pack, panoramic roof.', images: ['https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800'], featured: false, createdAt: serverTimestamp() },
      { make: 'Volvo', model: 'V90 T8 Recharge', year: 2022, price: 52000, mileage: 14000, fuelType: 'Hybrid', transmission: 'Automatic', bodyType: 'Estate', color: 'Crystal White', description: 'Inscription Pro, lounge pack.', images: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800'], featured: false, createdAt: serverTimestamp() },
      { make: 'Porsche', model: 'Panamera Sport Turismo', year: 2021, price: 88000, mileage: 9500, fuelType: 'Hybrid', transmission: 'Automatic', bodyType: 'Estate', color: 'Jet Black Metallic', description: '4S E-Hybrid, rear axle steering.', images: ['https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&q=80&w=800'], featured: false, createdAt: serverTimestamp() },
      { make: 'Alpina', model: 'B5 Touring', year: 2022, price: 94000, mileage: 3000, fuelType: 'Petrol', transmission: 'Automatic', bodyType: 'Estate', color: 'Alpina Green', description: 'Lavalina leather, classic 20" wheels.', images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800'], featured: true, createdAt: serverTimestamp() },
    ];

    try {
      for (const v of sampleVehicles) {
        await addDoc(collection(db, 'vehicles'), v);
      }
      toast.success('Sample inventory added successfully!');
    } catch (e) {
      toast.error('Failed to add sample data. You might need admin permissions.');
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-950">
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

      <div className="relative z-10 container mx-auto px-6 pt-32 pb-20">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-10">
          <div className="max-w-2xl">
            <Badge variant="outline" className="mb-4 px-3 py-1 rounded-full border-white/10 text-slate-400 font-black tracking-[0.2em] uppercase text-[9px]">Inventory</Badge>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 uppercase text-white">OUR <br /><span className="text-slate-500">COLLECTION</span></h1>
            <p className="text-slate-400 text-lg font-medium leading-relaxed">A curated selection of world-class vehicles, engineered for excellence.</p>
          </div>
          
          {vehicles.length === 0 && !loading && (
            <Button onClick={seedData} variant="outline" className="rounded-full px-8 h-12 gap-2 font-black border-white/20 text-white hover:bg-white/10 shadow-sm text-xs uppercase tracking-widest">
              <Sparkles className="w-4 h-4" />
              Seed Inventory
            </Button>
          )}
        </div>

        {/* Search and Filter Bar */}
        <div className="sticky top-24 z-30 mb-20">
          <div className="glass-dark rounded-[2.5rem] p-4 border border-white/10 shadow-2xl flex flex-col lg:flex-row gap-4">
            <div className="relative flex-grow">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
              <Input 
                placeholder="Search inventory..." 
                className="pl-14 h-14 rounded-2xl border-none bg-white/5 focus-visible:ring-white/10 text-lg font-bold placeholder:text-slate-600 text-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0 no-scrollbar px-2">
              {['All', 'SUV', 'Sedan', 'Hatchback', 'Coupe', 'Estate'].map((type) => (
                <Button
                  key={type}
                  variant={filterType === type ? 'default' : 'ghost'}
                  onClick={() => setFilterType(type)}
                  className={cn(
                    "h-14 px-8 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all duration-300",
                    filterType === type 
                      ? "bg-white text-slate-900 shadow-lg" 
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  )}
                >
                  {type}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Vehicle Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-[30rem] rounded-[2.5rem] bg-white border border-slate-100 animate-pulse" />
              ))
            ) : filteredVehicles.length > 0 ? (
              filteredVehicles.map((vehicle) => (
                <motion.div
                  layout
                  key={vehicle.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="vehicle-card group relative rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-md shadow-sm overflow-hidden flex flex-col hover:shadow-2xl transition-all duration-700"
                >
                  <div className="aspect-[16/10] relative overflow-hidden">
                    <img
                      src={vehicle.images[0]}
                      alt={`${vehicle.make} ${vehicle.model}`}
                      className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                      <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <Badge className="bg-white text-slate-900 font-black px-6 py-2 rounded-full text-[10px] uppercase tracking-widest border-none shadow-xl">
                          Explore Details
                        </Badge>
                      </div>
                    </div>

                    <div className="absolute top-6 left-6 flex gap-2 z-10">
                      <Badge className="bg-black/60 backdrop-blur-md text-white font-black px-3 py-1 rounded-full text-[8px] uppercase tracking-widest border-white/10">{vehicle.fuelType}</Badge>
                      <Badge className="bg-black/40 backdrop-blur-md text-white font-black px-3 py-1 rounded-full text-[8px] uppercase tracking-widest border-white/10">{vehicle.transmission}</Badge>
                    </div>
                    {vehicle.featured && (
                      <div className="absolute top-6 right-6 z-10">
                        <Badge className="bg-primary text-white font-black px-3 py-1 rounded-full shadow-lg text-[8px] uppercase tracking-widest border-none">Featured</Badge>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-10 flex-grow flex flex-col relative z-10">
                    <div className="flex justify-between items-start mb-8">
                      <div>
                        <p className="text-[10px] font-black text-primary mb-2 uppercase tracking-[0.2em]">{vehicle.year}</p>
                        <h3 className="text-3xl font-black tracking-tight leading-none uppercase mb-1 text-white group-hover:text-primary transition-colors duration-300">{vehicle.make}</h3>
                        <p className="text-slate-500 font-bold uppercase text-[11px] tracking-widest">{vehicle.model}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-black text-white">£{vehicle.price.toLocaleString()}</p>
                        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1">VAT Included</p>
                      </div>
                    </div>
                    
                    {/* Details reveal on hover */}
                    <div className="grid grid-cols-3 gap-3 mb-10 transition-all duration-500 group-hover:mb-6">
                      <div className="flex flex-col items-center p-4 rounded-2xl bg-white/5 text-center group-hover:bg-white/10 transition-all duration-300">
                        <Gauge className="h-4 w-4 mb-2 text-slate-500 group-hover:text-primary transition-colors duration-300" />
                        <span className="text-[8px] font-black uppercase tracking-widest text-slate-500 mb-1">Miles</span>
                        <span className="text-xs font-black text-slate-300">{vehicle.mileage.toLocaleString()}</span>
                      </div>
                      <div className="flex flex-col items-center p-4 rounded-2xl bg-white/5 text-center group-hover:bg-white/10 transition-all duration-300">
                        <Fuel className="h-4 w-4 mb-2 text-slate-500 group-hover:text-primary transition-colors duration-300" />
                        <span className="text-[8px] font-black uppercase tracking-widest text-slate-500 mb-1">Fuel</span>
                        <span className="text-xs font-black text-slate-300">{vehicle.fuelType}</span>
                      </div>
                      <div className="flex flex-col items-center p-4 rounded-2xl bg-white/5 text-center group-hover:bg-white/10 transition-all duration-300">
                        <Settings2 className="h-4 w-4 mb-2 text-slate-500 group-hover:text-primary transition-colors duration-300" />
                        <span className="text-[8px] font-black uppercase tracking-widest text-slate-500 mb-1">Trans</span>
                        <span className="text-xs font-black text-slate-300">{vehicle.transmission}</span>
                      </div>
                    </div>

                    <div className="max-h-0 opacity-0 overflow-hidden group-hover:max-h-20 group-hover:opacity-100 group-hover:mb-8 transition-all duration-700 ease-in-out">
                      <p className="text-slate-400 text-[11px] font-medium leading-relaxed line-clamp-2 uppercase tracking-wide">
                        {vehicle.description}
                      </p>
                    </div>

                    <Button asChild className="w-full mt-auto h-14 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-500 bg-white text-slate-900 hover:bg-primary hover:text-white hover:scale-[1.02] active:scale-95 shadow-xl shadow-white/5" variant="default">
                      <Link to={`/vehicle/${vehicle.id}`}>View Details</Link>
                    </Button>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-32 glass-dark rounded-[2.5rem] border border-dashed border-white/10">
                <Car className="h-16 w-16 text-slate-700 mx-auto mb-6" />
                <h3 className="text-2xl font-black mb-2 uppercase text-white">No matches</h3>
                <p className="text-slate-500 font-bold text-sm mb-10 uppercase tracking-widest">Adjust your filters</p>
                <Button onClick={() => { setSearchTerm(''); setFilterType('All'); }} variant="outline" className="rounded-full px-10 h-14 font-black border-white/20 text-white hover:bg-white/10 shadow-sm text-xs uppercase tracking-widest">
                  Clear all
                </Button>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default UsedCars;
