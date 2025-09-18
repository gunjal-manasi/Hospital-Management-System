import React from 'react';
import { Button } from "@/components/ui/button";
import { Award, Users, Heart, Clock, Shield, Star, Building, Microscope } from "lucide-react";
import HospitalHeader from "../components/HospitalHeader";
import Footer from "../components/Footer";
import hospitalInterior from "@/assets/hospital-interior.jpg";
import doctorsTeam from "@/assets/doctors-team.jpg";

const About = () => {
  const milestones = [
    { year: "1998", title: "Hospital Founded", description: "MediCare opened with 50 beds and basic emergency services" },
    { year: "2005", title: "Major Expansion", description: "Added specialized departments and doubled our capacity" },
    { year: "2012", title: "Technology Upgrade", description: "Introduced advanced imaging and surgical equipment" },
    { year: "2020", title: "Digital Transformation", description: "Launched telemedicine and digital patient services" },
    { year: "2024", title: "AI Integration", description: "Implemented AI-assisted diagnosis and treatment planning" }
  ];

  const values = [
    {
      icon: Heart,
      title: "Compassionate Care",
      description: "We treat every patient with empathy, respect, and dignity, ensuring their comfort throughout their healthcare journey."
    },
    {
      icon: Shield,
      title: "Safety First",
      description: "Patient safety is our top priority. We maintain the highest standards of medical safety and infection control."
    },
    {
      icon: Star,
      title: "Excellence",
      description: "We strive for excellence in everything we do, from medical treatments to patient experience."
    },
    {
      icon: Users,
      title: "Teamwork",
      description: "Our multidisciplinary approach ensures coordinated care through collaboration among all healthcare professionals."
    }
  ];

  const leadership = [
    {
      name: "Dr. Sarah Mitchell",
      position: "Chief Medical Officer",
      experience: "20+ years in healthcare administration",
      specialty: "Former cardiothoracic surgeon with MBA in Healthcare Management"
    },
    {
      name: "Dr. James Rodriguez",
      position: "Medical Director",
      experience: "18+ years in emergency medicine",
      specialty: "Board-certified emergency physician and healthcare quality expert"
    },
    {
      name: "Maria Thompson",
      position: "Chief Executive Officer",
      experience: "25+ years in healthcare leadership", 
      specialty: "Healthcare administration and strategic planning expert"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <HospitalHeader />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              About{' '}
              <span className="bg-gradient-to-r from-primary-light to-secondary-light bg-clip-text text-transparent">
                MediCare
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-8">
              25 years of excellence in healthcare, dedicated to improving lives and promoting wellness in our community.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="animate-fade-in">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Our Mission & Vision
              </h2>
              <div className="space-y-6">
                <div className="p-6 bg-gradient-subtle rounded-xl border border-border/50">
                  <h3 className="text-xl font-semibold text-primary mb-3">Mission</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To provide exceptional healthcare services with compassion, innovation, and excellence. 
                    We are committed to improving the health and well-being of our community through 
                    patient-centered care, advanced medical technology, and continuous improvement.
                  </p>
                </div>
                <div className="p-6 bg-gradient-subtle rounded-xl border border-border/50">
                  <h3 className="text-xl font-semibold text-secondary mb-3">Vision</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To be the leading healthcare provider in our region, recognized for clinical excellence, 
                    innovative treatments, and outstanding patient experience. We envision a healthier 
                    community where everyone has access to world-class medical care.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="animate-slide-in-right">
              <img
                src={hospitalInterior}
                alt="Hospital interior"
                className="w-full h-[400px] object-cover rounded-2xl shadow-large"
              />
            </div>
          </div>

          {/* Statistics */}
          <div className="grid md:grid-cols-4 gap-8 mb-20">
            {[
              { number: "50,000+", label: "Patients Served Annually" },
              { number: "100+", label: "Medical Professionals" },
              { number: "25", label: "Medical Departments" },
              { number: "98%", label: "Patient Satisfaction" }
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-xl shadow-medium hover:shadow-large transition-all duration-300">
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These fundamental principles guide everything we do and shape our commitment to exceptional healthcare.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center p-8 bg-white rounded-xl shadow-medium hover:shadow-large transition-all duration-300 hover:scale-105"
              >
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-glow">
                  <value.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Our Journey of Excellence
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From a small clinic to a comprehensive medical center, our commitment to healthcare excellence has never wavered.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-start mb-12 last:mb-0">
                <div className="flex-shrink-0 w-24 text-center">
                  <div className="text-2xl font-bold text-primary">{milestone.year}</div>
                </div>
                <div className="flex-shrink-0 w-4 h-4 bg-primary rounded-full mt-2 mx-6 relative">
                  {index !== milestones.length - 1 && (
                    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-0.5 h-12 bg-border"></div>
                  )}
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-semibold text-foreground mb-2">{milestone.title}</h3>
                  <p className="text-muted-foreground">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Leadership Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our experienced leadership team brings decades of healthcare expertise and a shared vision for excellence.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {leadership.map((leader, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-medium hover:shadow-large transition-all duration-300">
                <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="h-10 w-10 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground text-center mb-2">{leader.name}</h3>
                <div className="text-primary font-medium text-center mb-3">{leader.position}</div>
                <div className="text-sm text-muted-foreground text-center mb-3">{leader.experience}</div>
                <p className="text-sm text-muted-foreground text-center">{leader.specialty}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button variant="medical" size="lg">
              Contact Our Leadership Team
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;