import React from 'react';
import { Building, Compass, FileText, Users, Calculator, Clipboard } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <FileText className="h-12 w-12" />,
      title: 'Elaboración de Planos Arquitectónicos',
      description: 'Planos arquitectónicos, estructurales e instalaciones con precisión técnica y cumplimiento normativo en Tandil y zona.'
    },
    {
      icon: <Building className="h-12 w-12" />,
      title: 'Proyectos de Construcción Integral',
      description: 'Desarrollo integral de proyectos de construcción desde la conceptualización hasta la documentación final en Tandil.'
    },
    {
      icon: <Compass className="h-12 w-12" />,
      title: 'Asesoría Técnica en Construcción',
      description: 'Consultoría especializada en normativas, códigos de edificación y optimización de proyectos constructivos.'
    },
    {
      icon: <Calculator className="h-12 w-12" />,
      title: 'Cálculos Estructurales Profesionales',
      description: 'Análisis y cálculo de estructuras para garantizar seguridad y eficiencia constructiva en todos los proyectos.'
    },
    {
      icon: <Clipboard className="h-12 w-12" />,
      title: 'Gestión de Trámites Municipales',
      description: 'Acompañamiento en permisos municipales de Tandil y documentación técnica requerida para construcción.'
    },
    {
      icon: <Users className="h-12 w-12" />,
      title: 'Dirección Técnica de Obra',
      description: 'Supervisión técnica profesional y coordinación durante todo el proceso de construcción.'
    }
  ];

  return (
    <section className="py-20 bg-slate-50" itemScope itemType="https://schema.org/Service">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6" itemProp="name">
            Servicios Profesionales
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto" itemProp="description">
            Maestro Mayor de Obras en Tandil que ofrece soluciones integrales para proyectos de construcción, 
            elaboración de planos y asesoría técnica, respaldados por experiencia y compromiso con la calidad.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-200"
            >
              <div className="text-blue-800 mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">
                {service.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;