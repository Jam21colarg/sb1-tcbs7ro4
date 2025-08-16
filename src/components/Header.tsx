import React from 'react';
import { Phone, MapPin, Mail } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-slate-800 text-white py-4 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-amber-500 p-2 rounded-lg">
              <Mail className="h-5 w-5 text-slate-800" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Maestro Mayor de Obras</h1>
              <p className="text-sm text-slate-300">Yanina Valbuena</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-amber-500" />
              <span>249-4492375</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-amber-500" />
              <span>yanimmo08@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-amber-500" />
              <span>Avellaneda 966, Tandil, Buenos Aires</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;