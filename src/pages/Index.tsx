import React, { useState, useEffect } from 'react';
import HospitalHeader from "../components/HospitalHeader";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import ServicesSection from "../components/ServicesSection";
import DoctorsSection from "../components/DoctorsSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import AppointmentModal from "../components/AppointmentModal";

const Index = () => {
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);

  // Global click handler for appointment buttons
  useEffect(() => {
    const handleAppointmentClick = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.textContent?.includes('Book Appointment') || 
          target.textContent?.includes('Book Now') ||
          target.closest('button')?.textContent?.includes('Book Appointment')) {
        e.preventDefault();
        setIsAppointmentModalOpen(true);
      }
    };

    document.addEventListener('click', handleAppointmentClick);
    return () => document.removeEventListener('click', handleAppointmentClick);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <HospitalHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <DoctorsSection />
        <ContactSection />
      </main>
      <Footer />
      
      <AppointmentModal
        isOpen={isAppointmentModalOpen}
        onClose={() => setIsAppointmentModalOpen(false)}
      />
    </div>
  );
};

export default Index;
