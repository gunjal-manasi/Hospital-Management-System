import React from "react";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight, Shield, Clock, Users, Sparkles } from "lucide-react";
import hospitalHero from "@/assets/hospital-hero-modern.jpg";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={hospitalHero}
          alt="Modern hospital facility"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div> {/* subtle overlay for text contrast */}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-20">
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Trust Indicators */}
          <div className="flex justify-center items-center space-x-6 mb-8 animate-fade-in">
            <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30 hover:scale-105 transition">
              <Shield className="h-5 w-5 text-green-400" />
              <span className="text-sm font-medium">Certified Excellence</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30 hover:scale-105 transition">
              <Clock className="h-5 w-5 text-yellow-400" />
              <span className="text-sm font-medium">24/7 Emergency</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30 hover:scale-105 transition">
              <Users className="h-5 w-5 text-blue-300" />
              <span className="text-sm font-medium">Expert Team</span>
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold animate-fade-in-up leading-tight drop-shadow-lg">
            Book Your Appointment –{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-white via-blue-200 to-teal-300 bg-clip-text text-transparent">
                At Your Convenience
              </span>
              <Sparkles className="absolute -top-2 -right-2 h-8 w-8 text-yellow-300 animate-pulse" />
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-2xl mt-6 mb-10 text-white/90 animate-fade-in-up max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Experience world-class healthcare with compassionate care. Your
            health is our priority, your comfort is our commitment.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-scale-in mb-16">
            <Button
              className="group bg-gradient-to-r from-blue-500 to-teal-400 text-white hover:shadow-2xl transition-all duration-300 transform hover:scale-105 px-8 py-4 text-lg font-semibold rounded-full"
              size="lg"
            >
              <Calendar className="h-5 w-5 mr-2 transition-transform group-hover:scale-110" />
              Book Appointment Now
              <ArrowRight className="h-5 w-5 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              className="bg-white/20 border-2 border-white/40 text-white hover:bg-white/30 backdrop-blur-md px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
              size="lg"
            >
              Learn More About Our Services
            </Button>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in-up">
            <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-6 border border-white/30 hover:scale-105 transition-all duration-300">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                25+
              </div>
              <div className="text-white/90 font-medium">
                Years of Excellence
              </div>
            </div>
            <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-6 border border-white/30 hover:scale-105 transition-all duration-300">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                100+
              </div>
              <div className="text-white/90 font-medium">Expert Doctors</div>
            </div>
            <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-6 border border-white/30 hover:scale-105 transition-all duration-300">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                50,000+
              </div>
              <div className="text-white/90 font-medium">Happy Patients</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center bg-white/20 backdrop-blur-md">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;