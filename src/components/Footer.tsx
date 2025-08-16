import React from 'react';
import { Building2, Phone, MapPin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="h-8 w-8 text-amber-500" />
              <div>
                <h3 className="text-lg font-bold">Maestro Mayor de Obras</h3>
                <p className="text-sm text-slate-400">Yanina Valbuena</p>
              </div>
            </div>
            <p className="text-slate-300 mb-4">
              Especialista en proyectos de construcción, planos y asesoría técnica 
              en Tandil, Buenos Aires.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Servicios</h4>
            <ul className="space-y-2 text-slate-300">
              <li>• Elaboración de Planos</li>
              <li>• Proyectos de Construcción</li>
              <li>• Asesoría Técnica</li>
              <li>• Cálculos Estructurales</li>
              <li>• Gestión de Trámites</li>
              <li>• Dirección de Obra</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contacto</h4>
            <div className="space-y-3 text-slate-300">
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
        
        <div className="border-t border-slate-800 mt-8 pt-8 text-center">
          <p className="text-slate-400">
            © 2024 Maestro Mayor de Obras Yanina Valbuena. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;