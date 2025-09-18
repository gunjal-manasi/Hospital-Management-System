import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, MapPin, Star, Users, Search, Filter, Award, Clock } from "lucide-react";
import HospitalHeader from "../components/HospitalHeader";
import Footer from "../components/Footer";
import doctor1 from "@/assets/doctor-1.jpg";
import doctor2 from "@/assets/doctor-2.jpg";
import doctor3 from "@/assets/doctor-3.jpg";

const Doctors = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedAvailability, setSelectedAvailability] = useState('all');

  const specialties = [
    'all', 'Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 
    'Emergency Medicine', 'General Surgery', 'Ophthalmology', 'Dermatology'
  ];

  const doctors = [
    {
      id: 1,
      name: "Dr. Michael Chen",
      specialty: "Cardiothoracic Surgeon",
      subSpecialty: "Cardiology",
      experience: "15+ Years",
      rating: 4.9,
      patients: "2,500+",
      image: doctor1,
      bio: "Leading expert in minimally invasive cardiac procedures with extensive research in heart surgery innovations. Board-certified cardiothoracic surgeon with fellowship training at Johns Hopkins.",
      education: ["MD - Harvard Medical School", "Residency - Massachusetts General Hospital", "Fellowship - Johns Hopkins Hospital"],
      availability: "Mon, Wed, Fri",
      languages: ["English", "Mandarin", "Spanish"],
      awards: ["Top Doctor 2023", "Excellence in Cardiac Surgery", "Patient Choice Award"],
      consultationFee: "$350",
      location: "Cardiac Center - Floor 3"
    },
    {
      id: 2,
      name: "Dr. Sarah Johnson",
      specialty: "Neurologist",
      subSpecialty: "Neurology",
      experience: "12+ Years",
      rating: 4.8,
      patients: "2,100+",
      image: doctor2,
      bio: "Specialized in treating complex neurological conditions with a focus on patient-centered care. Expert in stroke treatment, epilepsy management, and neurodegenerative diseases.",
      education: ["MD - Stanford University", "Residency - UCSF Medical Center", "Fellowship - Mayo Clinic"],
      availability: "Tue, Thu, Sat",
      languages: ["English", "French"],
      awards: ["Neurologist of the Year 2022", "Research Excellence Award", "Compassionate Care Award"],
      consultationFee: "$300",
      location: "Neurology Department - Floor 4"
    },
    {
      id: 3,
      name: "Dr. Ahmed Patel",
      specialty: "Pediatric Specialist",
      subSpecialty: "Pediatrics",
      experience: "10+ Years",
      rating: 4.9,
      patients: "3,200+",
      image: doctor3,
      bio: "Dedicated to providing comprehensive healthcare for children with a gentle and caring approach. Specializes in pediatric emergency medicine and adolescent health.",
      education: ["MD - University of Pennsylvania", "Residency - Children's Hospital of Philadelphia", "Fellowship - Boston Children's Hospital"],
      availability: "Mon-Fri",
      languages: ["English", "Hindi", "Gujarati"],
      awards: ["Pediatrician of the Year 2023", "Child Advocate Award", "Excellence in Patient Care"],
      consultationFee: "$250",
      location: "Pediatric Wing - Floor 2"
    },
    {
      id: 4,
      name: "Dr. Emily Rodriguez",
      specialty: "Emergency Medicine Physician",
      subSpecialty: "Emergency Medicine",
      experience: "8+ Years",
      rating: 4.7,
      patients: "4,000+",
      image: doctor1,
      bio: "Board-certified emergency physician with expertise in trauma care and critical care medicine. Available 24/7 for emergency consultations.",
      education: ["MD - UCLA Medical School", "Residency - Cedars-Sinai Medical Center"],
      availability: "24/7 On-Call",
      languages: ["English", "Spanish"],
      awards: ["Emergency Medicine Excellence", "Trauma Care Specialist"],
      consultationFee: "$200",
      location: "Emergency Department - Ground Floor"
    },
    {
      id: 5,
      name: "Dr. Robert Kim",
      specialty: "Orthopedic Surgeon",
      subSpecialty: "Orthopedics",
      experience: "18+ Years",
      rating: 4.8,
      patients: "2,800+",
      image: doctor2,
      bio: "Renowned orthopedic surgeon specializing in joint replacement, sports medicine, and spine surgery. Pioneer in robotic-assisted surgical techniques.",
      education: ["MD - Johns Hopkins University", "Residency - Hospital for Special Surgery", "Fellowship - Mayo Clinic"],
      availability: "Mon, Wed, Thu",
      languages: ["English", "Korean"],
      awards: ["Top Orthopedic Surgeon 2023", "Innovation in Surgery Award"],
      consultationFee: "$400",
      location: "Orthopedic Center - Floor 5"
    },
    {
      id: 6,
      name: "Dr. Lisa Wang",
      specialty: "Ophthalmologist",
      subSpecialty: "Ophthalmology", 
      experience: "14+ Years",
      rating: 4.9,
      patients: "2,200+",
      image: doctor3,
      bio: "Expert in advanced eye care including cataract surgery, LASIK, and retinal treatments. Committed to preserving and enhancing vision for all patients.",
      education: ["MD - University of Michigan", "Residency - Wills Eye Hospital", "Fellowship - Bascom Palmer Eye Institute"],
      availability: "Tue, Wed, Fri",
      languages: ["English", "Mandarin"],
      awards: ["Excellence in Eye Care", "Top LASIK Surgeon 2022"],
      consultationFee: "$275",
      location: "Eye Care Center - Floor 3"
    }
  ];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'all' || doctor.subSpecialty === selectedSpecialty;
    const matchesAvailability = selectedAvailability === 'all' || 
                               (selectedAvailability === 'weekdays' && !doctor.availability.includes('24/7')) ||
                               (selectedAvailability === 'emergency' && doctor.availability.includes('24/7'));
    
    return matchesSearch && matchesSpecialty && matchesAvailability;
  });

  return (
    <div className="min-h-screen bg-background">
      <HospitalHeader />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Meet Our{' '}
              <span className="bg-gradient-to-r from-primary-light to-secondary-light bg-clip-text text-transparent">
                Expert Doctors
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-8">
              Board-certified physicians dedicated to providing exceptional healthcare with compassion and expertise.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-background border-b border-border/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or specialty..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-12"
                />
              </div>
              
              <Select onValueChange={setSelectedSpecialty} defaultValue="all">
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select specialty" />
                </SelectTrigger>
                <SelectContent>
                  {specialties.map((specialty) => (
                    <SelectItem key={specialty} value={specialty}>
                      {specialty === 'all' ? 'All Specialties' : specialty}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select onValueChange={setSelectedAvailability} defaultValue="all">
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Availability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Availability</SelectItem>
                  <SelectItem value="weekdays">Weekdays</SelectItem>
                  <SelectItem value="emergency">24/7 Emergency</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Results Counter */}
      <section className="py-6 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <p className="text-muted-foreground text-center">
            Showing {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''}
            {selectedSpecialty !== 'all' && ` in ${selectedSpecialty}`}
          </p>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            {filteredDoctors.map((doctor, index) => (
              <div
                key={doctor.id}
                className="bg-white rounded-2xl shadow-medium hover:shadow-large transition-all duration-300 overflow-hidden animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="md:flex">
                  {/* Doctor Image */}
                  <div className="md:w-1/3 relative">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-full h-64 md:h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-semibold">{doctor.rating}</span>
                      </div>
                    </div>
                  </div>

                  {/* Doctor Info */}
                  <div className="md:w-2/3 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-foreground mb-1">{doctor.name}</h3>
                        <p className="text-primary font-semibold text-lg">{doctor.specialty}</p>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-2">
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{doctor.experience}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users className="h-4 w-4" />
                            <span>{doctor.patients} patients</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-primary">{doctor.consultationFee}</div>
                        <div className="text-sm text-muted-foreground">Consultation</div>
                      </div>
                    </div>

                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {doctor.bio}
                    </p>

                    {/* Availability and Location */}
                    <div className="grid grid-cols-2 gap-4 mb-4 p-3 bg-gradient-subtle rounded-lg">
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Available:</div>
                        <div className="text-sm font-medium text-secondary">{doctor.availability}</div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Location:</div>
                        <div className="text-sm font-medium text-accent">{doctor.location}</div>
                      </div>
                    </div>

                    {/* Languages */}
                    <div className="mb-4">
                      <div className="text-xs text-muted-foreground mb-2">Languages:</div>
                      <div className="flex flex-wrap gap-2">
                        {doctor.languages.map((lang, i) => (
                          <span key={i} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                            {lang}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Awards */}
                    <div className="mb-6">
                      <div className="text-xs text-muted-foreground mb-2">Recent Awards:</div>
                      <div className="flex items-center space-x-1 text-xs">
                        <Award className="h-3 w-3 text-yellow-500" />
                        <span className="text-muted-foreground">{doctor.awards[0]}</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-3">
                      <Button variant="medical" className="flex-1">
                        <Calendar className="h-4 w-4 mr-2" />
                        Book Appointment
                      </Button>
                      <Button variant="outline" className="flex-1">
                        View Profile
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredDoctors.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl text-muted-foreground mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">No doctors found</h3>
              <p className="text-muted-foreground">Try adjusting your search criteria or browse all doctors.</p>
              <Button
                variant="medical"
                className="mt-4"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedSpecialty('all');
                  setSelectedAvailability('all');
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Doctors;