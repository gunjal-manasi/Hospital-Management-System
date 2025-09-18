import React from 'react';
import { 
  Heart, 
  Brain, 
  Bone, 
  Baby, 
  Eye, 
  Pill, 
  Shield, 
  Stethoscope,
  Activity,
  Zap,
  Microscope,
  Ambulance
} from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: Heart,
      title: "Cardiology",
      description: "Comprehensive heart care with advanced diagnostic and treatment options.",
      color: "text-red-500",
      bgColor: "bg-red-50 hover:bg-red-100"
    },
    {
      icon: Brain,
      title: "Neurology",
      description: "Expert care for neurological conditions and brain health.",
      color: "text-purple-500",
      bgColor: "bg-purple-50 hover:bg-purple-100"
    },
    {
      icon: Bone,
      title: "Orthopedics",
      description: "Bone, joint, and muscle care with modern surgical techniques.",
      color: "text-blue-500",
      bgColor: "bg-blue-50 hover:bg-blue-100"
    },
    {
      icon: Baby,
      title: "Pediatrics",
      description: "Specialized healthcare for infants, children, and adolescents.",
      color: "text-pink-500",
      bgColor: "bg-pink-50 hover:bg-pink-100"
    },
    {
      icon: Eye,
      title: "Ophthalmology",
      description: "Complete eye care services and vision correction procedures.",
      color: "text-teal-500",
      bgColor: "bg-teal-50 hover:bg-teal-100"
    },
    {
      icon: Pill,
      title: "Pharmacy",
      description: "24/7 pharmacy services with prescription management.",
      color: "text-green-500",
      bgColor: "bg-green-50 hover:bg-green-100"
    },
    {
      icon: Activity,
      title: "Emergency Care",
      description: "Round-the-clock emergency medical services and trauma care.",
      color: "text-red-600",
      bgColor: "bg-red-50 hover:bg-red-100"
    },
    {
      icon: Microscope,
      title: "Laboratory",
      description: "Advanced diagnostic testing and pathology services.",
      color: "text-indigo-500",
      bgColor: "bg-indigo-50 hover:bg-indigo-100"
    },
    {
      icon: Stethoscope,
      title: "General Medicine",
      description: "Primary care and preventive medicine for all ages.",
      color: "text-primary",
      bgColor: "bg-primary-light hover:bg-primary-light"
    },
    {
      icon: Shield,
      title: "Preventive Care",
      description: "Health screenings, vaccinations, and wellness programs.",
      color: "text-secondary",
      bgColor: "bg-secondary-light hover:bg-secondary-light"
    },
    {
      icon: Zap,
      title: "Radiology",
      description: "Advanced imaging services including MRI, CT, and X-ray.",
      color: "text-yellow-500",
      bgColor: "bg-yellow-50 hover:bg-yellow-100"
    },
    {
      icon: Ambulance,
      title: "Ambulance Service",
      description: "Fast and reliable emergency transportation services.",
      color: "text-orange-500",
      bgColor: "bg-orange-50 hover:bg-orange-100"
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Our Medical{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive healthcare services delivered by our expert medical team 
            using state-of-the-art technology and compassionate care.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group p-6 rounded-xl border border-border/50 ${service.bgColor} 
                         transition-all duration-300 hover:shadow-large hover:scale-105 
                         cursor-pointer animate-fade-in-up`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col items-center text-center">
                <div className={`p-3 rounded-xl bg-white shadow-soft mb-4 group-hover:shadow-medium 
                               transition-all duration-300 group-hover:scale-110`}>
                  <service.icon className={`h-8 w-8 ${service.color}`} />
                </div>
                
                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-sm text-muted-foreground group-hover:text-muted-dark transition-colors">
                  {service.description}
                </p>

                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-primary font-medium text-sm hover:text-primary-dark cursor-pointer">
                    Learn More →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fade-in">
          <div className="bg-gradient-subtle p-8 rounded-2xl border border-border/50 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Need a Specific Service?
            </h3>
            <p className="text-muted-foreground mb-6">
              Contact our medical team for personalized care and treatment options 
              tailored to your specific health needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary-dark transition-colors font-medium">
                Contact Our Team
              </button>
              <button className="px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors font-medium">
                View All Services
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;