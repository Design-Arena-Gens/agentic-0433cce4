"use client";

import dynamic from 'next/dynamic';
import { useEffect, useMemo, useState } from 'react';
import { FiFilter } from 'react-icons/fi';

const Map = dynamic(() => import('../../components/PropertyMap'), { ssr: false });

const SAMPLE_PROPERTIES = [
  { id: '1', title: 'City Apartment, Kathmandu', price: 'NPR 1.2Cr', lat: 27.7172, lng: 85.3240, region: 'Pahad' },
  { id: '2', title: 'Riverside Bungalow, Chitwan', price: 'NPR 1.8Cr', lat: 27.5291, lng: 84.3542, region: 'Terai' },
  { id: '3', title: 'Mountain View Villa, Pokhara', price: 'NPR 3.2Cr', lat: 28.2096, lng: 83.9856, region: 'Himal' },
  { id: '4', title: 'Farmhouse, Rupandehi', price: 'NPR 80L', lat: 27.5717, lng: 83.5070, region: 'Terai' },
];

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState<string|undefined>();
  const [position, setPosition] = useState<[number, number] | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setPosition([pos.coords.latitude, pos.coords.longitude]);
      }, () => {}, { enableHighAccuracy: true, timeout: 8000 });
    }
  }, []);

  const filtered = useMemo(() => {
    return SAMPLE_PROPERTIES.filter(p => (
      (!region || p.region === region) &&
      (p.title.toLowerCase().includes(query.toLowerCase()))
    ));
  }, [query, region]);

  return (
    <main className="h-[calc(100vh-84px)]">
      <div className="p-4 space-y-3">
        <div className="flex gap-2">
          <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search properties..." className="flex-1 rounded-lg border px-3 py-2" />
          <button className="btn bg-himal-600 text-white px-3" aria-label="Filter"><FiFilter /></button>
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {['All','Terai','Pahad','Himal'].map(r => (
            <button key={r} onClick={()=>setRegion(r==='All'?undefined:r)} className={`btn px-3 ${region===r? 'bg-terai-500 text-white':'bg-gray-100'}`}>{r}</button>
          ))}
        </div>
      </div>
      <Map properties={filtered} userPosition={position} />
    </main>
  );
}
