import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { 
  Heart, Brain, Bone, Baby, Eye, Pill, Shield, Stethoscope, Activity, 
  Zap, Microscope, Ambulance, Clock, Award, Users, CheckCircle
} from "lucide-react";
import HospitalHeader from "../components/HospitalHeader";
import Footer from "../components/Footer";

const Services = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const serviceCategories = [
    { id: 'all', label: 'All Services' },
    { id: 'emergency', label: 'Emergency Care' },
    { id: 'surgical', label: 'Surgical Services' },
    { id: 'diagnostic', label: 'Diagnostic Services' },
    { id: 'specialized', label: 'Specialized Care' }
  ];

  const services = [
    {
      id: 1,
      icon: Activity,
      title: "Emergency Care",
      category: "emergency",
      description: "24/7 emergency medical services with trauma care and critical care units.",
      features: ["24/7 Availability", "Trauma Center", "Critical Care", "Emergency Surgery"],
      waitTime: "< 15 minutes",
      rating: 4.9
    },
    {
      id: 2,
      icon: Heart,
      title: "Cardiology",
      category: "specialized",
      description: "Comprehensive heart care with advanced diagnostic and treatment options.",
      features: ["Heart Surgery", "Cardiac Catheterization", "Echocardiography", "Stress Testing"],
      waitTime: "2-5 days",
      rating: 4.8
    },
    {
      id: 3,
      icon: Brain,
      title: "Neurology",
      category: "specialized",
      description: "Expert care for neurological conditions and brain health.",
      features: ["Brain Surgery", "Stroke Treatment", "Epilepsy Care", "Memory Disorders"],
      waitTime: "1-3 days",
      rating: 4.9
    },
    {
      id: 4,
      icon: Bone,
      title: "Orthopedics",
      category: "surgical",
      description: "Bone, joint, and muscle care with modern surgical techniques.",
      features: ["Joint Replacement", "Sports Medicine", "Fracture Care", "Spine Surgery"],
      waitTime: "3-7 days",
      rating: 4.7
    },
    {
      id: 5,
      icon: Baby,
      title: "Pediatrics",
      category: "specialized",
      description: "Specialized healthcare for infants, children, and adolescents.",
      features: ["Newborn Care", "Pediatric Surgery", "Vaccinations", "Child Development"],
      waitTime: "Same day",
      rating: 4.9
    },
    {
      id: 6,
      icon: Eye,
      title: "Ophthalmology",
      category: "surgical",
      description: "Complete eye care services and vision correction procedures.",
      features: ["Cataract Surgery", "LASIK", "Retinal Care", "Glaucoma Treatment"],
      waitTime: "1-2 weeks",
      rating: 4.8
    },
    {
      id: 7,
      icon: Microscope,
      title: "Laboratory Services",
      category: "diagnostic",
      description: "Advanced diagnostic testing and pathology services.",
      features: ["Blood Tests", "Pathology", "Microbiology", "Genetic Testing"],
      waitTime: "Same day",
      rating: 4.8
    },
    {
      id: 8,
      icon: Zap,
      title: "Radiology",
      category: "diagnostic",
      description: "Advanced imaging services including MRI, CT, and X-ray.",
      features: ["MRI Scans", "CT Scans", "X-rays", "Ultrasound"],
      waitTime: "1-3 days",
      rating: 4.7
    },
    {
      id: 9,
      icon: Pill,
      title: "Pharmacy Services",
      category: "all",
      description: "24/7 pharmacy services with prescription management.",
      features: ["24/7 Availability", "Prescription Delivery", "Medication Counseling", "Insurance Support"],
      waitTime: "< 30 minutes",
      rating: 4.9
    }
  ];

  const filteredServices = selectedCategory === 'all' 
    ? services 
    : services.filter(service => service.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <HospitalHeader />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Our Medical{' '}
              <span className="bg-gradient-to-r from-primary-light to-secondary-light bg-clip-text text-transparent">
                Services
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-8">
              Comprehensive healthcare services delivered by expert medical professionals using state-of-the-art technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg">
                Book Appointment
              </Button>
              <Button variant="heroOutline" size="lg">
                Emergency Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Filter */}
      <section className="py-12 bg-background border-b border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {serviceCategories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "medical" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className="min-w-[120px]"
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => (
              <div
                key={service.id}
                className="bg-white rounded-xl shadow-medium hover:shadow-large transition-all duration-300 hover:scale-105 overflow-hidden animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Service Header */}
                <div className="p-6 bg-gradient-subtle">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-gradient-primary rounded-xl shadow-soft">
                      <service.icon className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-3 h-3 rounded-full ${
                            i < Math.floor(service.rating) ? 'bg-yellow-400' : 'bg-gray-200'
                          }`}
                        />
                      ))}
                      <span className="ml-2 text-sm font-medium">{service.rating}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm">{service.description}</p>
                </div>

                {/* Service Details */}
                <div className="p-6">
                  <div className="mb-6">
                    <h4 className="font-semibold text-foreground mb-3">Key Features:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {service.features.map((feature, i) => (
                        <div key={i} className="flex items-center space-x-2">
                          <CheckCircle className="h-3 w-3 text-success" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-6 p-3 bg-gradient-subtle rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium">Wait Time:</span>
                    </div>
                    <span className="text-sm text-secondary font-semibold">{service.waitTime}</span>
                  </div>

                  <div className="flex space-x-3">
                    <Button variant="medical" className="flex-1">
                      Book Now
                    </Button>
                    <Button variant="outline" className="flex-1">
                      Learn More
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Why Choose Our Services?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine cutting-edge technology with compassionate care to deliver exceptional healthcare outcomes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: "Board-Certified Experts",
                description: "All our specialists are board-certified with years of experience in their respective fields."
              },
              {
                icon: Shield,
                title: "State-of-the-Art Equipment",
                description: "We use the latest medical technology and equipment to ensure accurate diagnosis and effective treatment."
              },
              {
                icon: Users,
                title: "Coordinated Care Team",
                description: "Our multidisciplinary approach ensures seamless coordination among all healthcare professionals."
              }
            ].map((feature, index) => (
              <div key={index} className="text-center p-8 bg-white rounded-xl shadow-medium hover:shadow-large transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-glow">
                  <feature.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Experience Excellence in Healthcare?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Don't wait to get the care you deserve. Book your appointment today and join thousands of satisfied patients.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg">
              Book Appointment Now
            </Button>
            <Button variant="heroOutline" size="lg">
              Contact Our Team
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;