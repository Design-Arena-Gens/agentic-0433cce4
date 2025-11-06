"use client";
import Image from 'next/image'
import { motion } from 'framer-motion'
import Link from 'next/link'

const featured = [
  {
    id: 'f1',
    title: 'Mountain View Villa, Pokhara',
    price: 'NPR 3.2Cr',
    region: 'Himal',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'f2',
    title: 'Riverside Bungalow, Chitwan',
    price: 'NPR 1.8Cr',
    region: 'Terai',
    image: 'https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1600&auto=format&fit=crop'
  }
]

const recent = [
  {
    id: 'r1',
    title: 'Cozy Home, Lalitpur',
    price: 'NPR 95L',
    region: 'Pahad',
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'r2',
    title: 'City Apartment, Kathmandu',
    price: 'NPR 1.2Cr',
    region: 'Pahad',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'r3',
    title: 'Farmhouse, Rupandehi',
    price: 'NPR 80L',
    region: 'Terai',
    image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=1600&auto=format&fit=crop'
  }
]

function Card({ item }: { item: any }) {
  return (
    <div className="card">
      <div className="relative h-44">
        <Image src={item.image} alt={item.title} fill className="object-cover" />
      </div>
      <div className="p-4">
        <div className="text-sm text-gray-500">{item.region}</div>
        <div className="font-semibold text-lg leading-snug">{item.title}</div>
        <div className="mt-1 text-himal-700 font-semibold">{item.price}</div>
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <main className="mx-auto max-w-md px-4 pt-4 pb-6 space-y-8">
      <section className="rounded-2xl p-4 bg-gradient-to-r from-pahad-100 to-himal-100 ring-1 ring-black/5">
        <h1 className="text-2xl font-bold">Discover homes across Nepal</h1>
        <p className="text-gray-600">Terai ? Pahad ? Himal</p>
        <div className="mt-4 flex gap-3">
          <Link href="/search" className="btn bg-himal-600 text-white px-4">Search</Link>
          <Link href="/list" className="btn bg-terai-500 text-white px-4">List Property</Link>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-lg">Featured</h2>
          <Link className="text-himal-700 text-sm" href="/search?featured=1">See all</Link>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {featured.map((f) => (
            <motion.div key={f.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .4 }}>
              <Card item={f} />
            </motion.div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-lg">Recent listings</h2>
          <Link className="text-himal-700 text-sm" href="/search?sort=recent">See all</Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {recent.map((r) => (
            <motion.div key={r.id} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .35 }}>
              <Card item={r} />
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  )
}
