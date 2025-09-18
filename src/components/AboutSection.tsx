import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { ChevronRight, Award, Heart, Users, Clock } from "lucide-react";
import hospitalInterior from "@/assets/hospital-interior.jpg";

const AboutSection = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const features = [
    {
      icon: Award,
      title: "25+ Years Excellence",
      description: "Trusted healthcare provider since 1998"
    },
    {
      icon: Heart,
      title: "Compassionate Care",
      description: "Patient-centered approach to healing"
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "100+ certified medical professionals"
    },
    {
      icon: Clock,
      title: "24/7 Emergency",
      description: "Round-the-clock emergency services"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Column */}
          <div className="relative animate-fade-in">
            <div className="relative overflow-hidden rounded-2xl shadow-large">
              <img
                src={hospitalInterior}
                alt="Modern hospital interior"
                className="w-full h-[500px] object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-large animate-float">
              <div className="text-2xl font-bold text-primary">50,000+</div>
              <div className="text-sm text-muted-foreground">Happy Patients</div>
            </div>
          </div>

          {/* Content Column */}
          <div className="animate-slide-in-right">
            <div className="mb-6">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Committed to Your Health &{' '}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Well-being
                </span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                At MediCare, we combine cutting-edge medical technology with compassionate care 
                to provide exceptional healthcare services. Our mission is to improve lives and 
                promote wellness in our community.
              </p>

              {!isExpanded && (
                <Button 
                  variant="ghost" 
                  onClick={() => setIsExpanded(true)}
                  className="text-primary hover:text-primary-dark p-0 h-auto font-semibold"
                >
                  Read More About Our Mission
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              )}

              {isExpanded && (
                <div className="animate-fade-in space-y-4">
                  <p className="text-muted-foreground">
                    Founded in 1998, we have grown from a small clinic to a comprehensive 
                    medical center, always maintaining our commitment to personalized care. 
                    Our state-of-the-art facilities and innovative treatments ensure that 
                    every patient receives the highest standard of medical attention.
                  </p>
                  <p className="text-muted-foreground">
                    We believe in treating not just the condition, but the whole person. 
                    Our multidisciplinary approach combines the expertise of our medical 
                    professionals with the latest healthcare technologies.
                  </p>
                  <Button 
                    variant="ghost" 
                    onClick={() => setIsExpanded(false)}
                    className="text-primary hover:text-primary-dark p-0 h-auto font-semibold"
                  >
                    Show Less
                  </Button>
                </div>
              )}
            </div>

            {/* Feature Grid */}
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="p-4 bg-white/60 backdrop-blur-sm rounded-lg border border-border/50 hover:shadow-medium transition-all duration-300 hover:bg-white/80"
                >
                  <feature.icon className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button variant="medical" size="lg">
                Learn More About Us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;