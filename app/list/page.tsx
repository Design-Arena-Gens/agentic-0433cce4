"use client";

import { useForm } from 'react-hook-form';
import { useState } from 'react';
import Image from 'next/image';

type FormValues = {
  title: string;
  price: string;
  region: 'Terai'|'Pahad'|'Himal';
  description: string;
  images: FileList;
};

export default function ListPropertyPage() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>();
  const [previews, setPreviews] = useState<string[]>([]);

  const onSubmit = (data: FormValues) => {
    alert('Property submitted! (Demo)');
    reset();
    setPreviews([]);
  };

  const onImages = (files?: FileList) => {
    if (!files) return;
    const urls = Array.from(files).slice(0, 5).map((f) => URL.createObjectURL(f));
    setPreviews(urls);
  };

  return (
    <main className="mx-auto max-w-md p-4 space-y-4">
      <h1 className="text-xl font-semibold">List your property</h1>
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="block text-sm font-medium">Title</label>
          <input className="w-full rounded-lg border px-3 py-2" {...register('title', { required: true, minLength: 6 })} />
          {errors.title && <p className="text-sm text-red-600">Please enter a longer title.</p>}
        </div>
        <div>
          <label className="block text-sm font-medium">Price</label>
          <input className="w-full rounded-lg border px-3 py-2" {...register('price', { required: true })} />
        </div>
        <div>
          <label className="block text-sm font-medium">Region</label>
          <select className="w-full rounded-lg border px-3 py-2" {...register('region', { required: true })}>
            <option value="Terai">Terai</option>
            <option value="Pahad">Pahad</option>
            <option value="Himal">Himal</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium">Description</label>
          <textarea className="w-full rounded-lg border px-3 py-2" rows={4} {...register('description', { required: true, minLength: 20 })} />
          {errors.description && <p className="text-sm text-red-600">Please add more details.</p>}
        </div>
        <div>
          <label className="block text-sm font-medium">Photos (up to 5)</label>
          <input type="file" accept="image/*" multiple {...register('images')} onChange={(e)=>onImages(e.target.files||undefined)} />
          {previews.length>0 && (
            <div className="grid grid-cols-3 gap-2 mt-2">
              {previews.map((src, i) => (
                <div key={i} className="relative w-full aspect-square overflow-hidden rounded-lg">
                  <Image src={src} alt="preview" fill className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>
        <button className="btn bg-pahad-600 text-white w-full">Submit</button>
      </form>
    </main>
  );
}
