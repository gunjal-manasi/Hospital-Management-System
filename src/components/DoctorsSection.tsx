import React from 'react';
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Star, Users } from "lucide-react";
import doctor1 from "@/assets/doctor-1.jpg";
import doctor2 from "@/assets/doctor-2.jpg";
import doctor3 from "@/assets/doctor-3.jpg";
import doctorsTeam from "@/assets/doctors-team.jpg";

const DoctorsSection = () => {
  const doctors = [
    {
      id: 1,
      name: "Dr. Michael Chen",
      specialty: "Cardiothoracic Surgeon",
      experience: "15+ Years",
      rating: 4.9,
      patients: "2,500+",
      image: doctor1,
      bio: "Leading expert in minimally invasive cardiac procedures with extensive research in heart surgery innovations.",
      availability: "Mon, Wed, Fri"
    },
    {
      id: 2,
      name: "Dr. Sarah Johnson",
      specialty: "Neurologist",
      experience: "12+ Years",
      rating: 4.8,
      patients: "2,100+",
      image: doctor2,
      bio: "Specialized in treating complex neurological conditions with a focus on patient-centered care.",
      availability: "Tue, Thu, Sat"
    },
    {
      id: 3,
      name: "Dr. Ahmed Patel",
      specialty: "Pediatric Specialist",
      experience: "10+ Years",
      rating: 4.9,
      patients: "3,200+",
      image: doctor3,
      bio: "Dedicated to providing comprehensive healthcare for children with a gentle and caring approach.",
      availability: "Mon-Fri"
    }
  ];

  return (
    <section id="doctors" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Meet Our{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Expert Doctors
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our team of highly qualified medical professionals is committed to providing 
            exceptional healthcare with compassion and expertise.
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {doctors.map((doctor, index) => (
            <div
              key={doctor.id}
              className="group bg-white rounded-2xl shadow-medium hover:shadow-large transition-all duration-300 overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Doctor Image */}
              <div className="relative overflow-hidden">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-semibold">{doctor.rating}</span>
                  </div>
                </div>
              </div>

              {/* Doctor Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-1">{doctor.name}</h3>
                <p className="text-primary font-semibold mb-3">{doctor.specialty}</p>
                
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {doctor.bio}
                </p>

                {/* Stats Row */}
                <div className="flex items-center justify-between mb-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4 text-secondary" />
                    <span className="text-muted-foreground">{doctor.patients} Patients</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4 text-accent" />
                    <span className="text-muted-foreground">{doctor.experience}</span>
                  </div>
                </div>

                {/* Availability */}
                <div className="mb-4">
                  <div className="text-xs text-muted-foreground mb-1">Available:</div>
                  <div className="text-sm font-medium text-secondary">{doctor.availability}</div>
                </div>

                {/* Action Button */}
                <Button variant="medical" className="w-full group-hover:shadow-glow">
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Appointment
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Team Section */}
        <div className="bg-white rounded-2xl shadow-large overflow-hidden animate-fade-in">
          <div className="grid lg:grid-cols-2">
            {/* Team Image */}
            <div className="relative h-64 lg:h-auto">
              <img
                src={doctorsTeam}
                alt="Medical team"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20"></div>
            </div>

            {/* Team Content */}
            <div className="p-8 lg:p-12 flex items-center">
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
                  100+ Medical{' '}
                  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Professionals
                  </span>
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Our comprehensive medical team includes specialists from all major fields of medicine, 
                  nurses, technicians, and support staff working together to provide you with the best 
                  possible healthcare experience.
                </p>
                
                {/* Team Stats */}
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <div className="text-2xl font-bold text-primary">50+</div>
                    <div className="text-sm text-muted-foreground">Specialists</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-secondary">25+</div>
                    <div className="text-sm text-muted-foreground">Departments</div>
                  </div>
                </div>

                <Button variant="success" size="lg">
                  View All Doctors
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoctorsSection;