'use client';

import { Building2, MapPin } from 'lucide-react';
import Image from 'next/image';

export function CollegeHeader() {
  return (
    <div className="bg-gradient-to-r from-orange-400 via-yellow-400 to-teal-500 px-8 py-6 text-white">
      <div className="max-w-7xl mx-auto flex items-center gap-8">
        {/* Logo */}
        <div className="flex-shrink-0">
          <Image 
            src="/kmit-logo.png" 
            alt="KMIT Logo" 
            width={80} 
            height={80}
            className="w-20 h-20"
          />
        </div>

        {/* College Info */}
        <div className="flex-1 text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Building2 size={24} />
            <h1 className="text-2xl font-bold">KESHAV MEMORIAL INSTITUTE OF TECHNOLOGY</h1>
          </div>
          <p className="text-sm font-semibold mb-2">(AN AUTONOMOUS INSTITUTION)</p>
          <div className="flex items-center justify-center gap-2">
            <MapPin size={16} />
            <p className="text-sm">Narayanguda, Hyderabad, Telangana 500029</p>
          </div>
        </div>
      </div>
    </div>
  );
}
