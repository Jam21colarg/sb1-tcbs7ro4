import React from 'react';
import { Building2, Award, Users } from 'lucide-react';

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-blue-900 via-blue-800 to-slate-800 text-white py-20" itemScope itemType="https://schema.org/Organization">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight" itemProp="name">
              Maestro Mayor de Obras Tandil
              <span className="text-amber-400 block">Yanina Valbuena</span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold mb-6 leading-tight">
              Proyectos de Construcción 
              <span className="text-amber-400 block">con Excelencia</span>
            </h2>
            <p className="text-xl mb-8 text-slate-200 leading-relaxed" itemProp="description">
              Empresa constructora en Tandil, Buenos Aires, especializada en elaboración de planos arquitectónicos, proyectos de construcción y asesoría profesional. 
              Tu visión, nuestra experiencia.
            </p>
            <button className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
              Solicitar Presupuesto
            </button>
          </div>
          <div className="grid grid-cols-1 gap-6">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
              <Building2 className="h-12 w-12 text-amber-400 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Proyectos Integrales</h3>
              <p className="text-slate-300">Desde el diseño hasta la ejecución completa</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
              <Award className="h-12 w-12 text-amber-400 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Calidad Garantizada</h3>
              <p className="text-slate-300">Cumplimiento de normas y estándares</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;