import React from 'react';
import { GraduationCap, Clock, CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <section className="py-20 bg-white" itemScope itemType="https://schema.org/Person">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6" itemProp="name">
              <span itemProp="givenName">Yanina</span> <span itemProp="familyName">Valbuena</span>
              <span className="text-blue-800 block" itemProp="jobTitle">Maestro Mayor de Obras en Tandil</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed" itemProp="description">
              Con sólida formación académica y amplia experiencia en el sector de la construcción en Tandil y zona, 
              me especializo en brindar soluciones técnicas precisas y eficientes para cada proyecto.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <GraduationCap className="h-6 w-6 text-blue-800" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 mb-2">Formación Profesional</h4>
                  <p className="text-slate-600">Maestro Mayor de Obras con formación técnica especializada</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-amber-100 p-2 rounded-lg">
                  <Clock className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 mb-2">Experiencia Comprobada</h4>
                  <p className="text-slate-600">Años de experiencia en proyectos residenciales y comerciales</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-green-100 p-2 rounded-lg">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 mb-2">Calidad Asegurada</h4>
                  <p className="text-slate-600">Compromiso con la excelencia en cada proyecto</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-800 to-slate-800 p-8 rounded-2xl text-white">
            <h3 className="text-2xl font-bold mb-6">¿Por qué elegirnos?</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-amber-400 flex-shrink-0" />
                <span>Atención personalizada y profesional</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-amber-400 flex-shrink-0" />
                <span>Cumplimiento de plazos establecidos</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-amber-400 flex-shrink-0" />
                <span>Precios competitivos y transparentes</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-amber-400 flex-shrink-0" />
                <span>Asesoramiento integral durante todo el proceso</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-amber-400 flex-shrink-0" />
                <span>Amplio conocimiento de normativas locales</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;