import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Heart, Brain, Bone, Baby, Eye, Pill, Shield, Stethoscope, Activity, 
  Zap, Microscope, Ambulance, Users, Calendar, MapPin, Phone, Award, Clock
} from "lucide-react";
import HospitalHeader from "../components/HospitalHeader";
import Footer from "../components/Footer";

const Departments = () => {
  const [selectedDepartment, setSelectedDepartment] = useState('cardiology');

  const departments = [
    {
      id: 'cardiology',
      name: 'Cardiology',
      icon: Heart,
      image: '/api/placeholder/600/400',
      description: 'Our Cardiology Department provides comprehensive cardiovascular care using the latest technology and evidence-based treatments.',
      fullDescription: 'The Cardiology Department at MediCare is a leading center for heart and vascular care. We offer a full spectrum of cardiovascular services, from preventive care and diagnosis to complex interventional procedures and cardiac surgery. Our team of board-certified cardiologists, cardiac surgeons, and specialized nurses work together to provide personalized care for each patient.',
      services: [
        'Cardiac Catheterization',
        'Echocardiography',
        'Stress Testing',
        'Holter Monitoring',
        'Pacemaker Implantation',
        'Angioplasty and Stenting',
        'Heart Surgery',
        'Cardiac Rehabilitation'
      ],
      staff: {
        doctors: 8,
        nurses: 25,
        specialists: 12
      },
      contact: {
        phone: '+1 (555) 123-4567',
        extension: '2100',
        location: 'Cardiac Center - Floor 3',
        hours: 'Mon-Fri: 8AM-6PM, Sat: 9AM-1PM'
      },
      emergencyAvailable: true,
      waitTime: '2-5 days',
      patientSatisfaction: 4.9
    },
    {
      id: 'neurology',
      name: 'Neurology',
      icon: Brain,
      image: '/api/placeholder/600/400',
      description: 'Expert neurological care for brain, spine, and nervous system conditions with advanced diagnostic and treatment capabilities.',
      fullDescription: 'Our Neurology Department is equipped with state-of-the-art technology for diagnosing and treating disorders of the brain, spinal cord, and nervous system. We specialize in stroke care, epilepsy management, neurodegenerative diseases, and complex neurological conditions.',
      services: [
        'Stroke Treatment',
        'Epilepsy Management',
        'Memory Disorders Clinic',
        'Movement Disorders',
        'Headache and Migraine Care',
        'Neurosurgery',
        'EEG and EMG Testing',
        'Neurological Rehabilitation'
      ],
      staff: {
        doctors: 6,
        nurses: 18,
        specialists: 8
      },
      contact: {
        phone: '+1 (555) 123-4567',
        extension: '2200',
        location: 'Neurology Department - Floor 4',
        hours: 'Mon-Fri: 7AM-7PM, Emergency: 24/7'
      },
      emergencyAvailable: true,
      waitTime: '1-3 days',
      patientSatisfaction: 4.8
    },
    {
      id: 'pediatrics',
      name: 'Pediatrics',
      icon: Baby,
      image: '/api/placeholder/600/400',
      description: 'Specialized healthcare for children from newborns to adolescents with a focus on growth, development, and family-centered care.',
      fullDescription: 'The Pediatrics Department provides comprehensive healthcare for children of all ages. Our pediatric specialists are trained in child development and use age-appropriate techniques to ensure comfort and effective treatment for our young patients.',
      services: [
        'Newborn and Infant Care',
        'Childhood Vaccinations',
        'Growth and Development Monitoring',
        'Pediatric Emergency Care',
        'Adolescent Medicine',
        'Pediatric Surgery',
        'Child Psychology Services',
        'Family Support Programs'
      ],
      staff: {
        doctors: 10,
        nurses: 30,
        specialists: 15
      },
      contact: {
        phone: '+1 (555) 123-4567',
        extension: '2300',
        location: 'Pediatric Wing - Floor 2',
        hours: 'Mon-Fri: 8AM-8PM, Sat-Sun: 10AM-4PM'
      },
      emergencyAvailable: true,
      waitTime: 'Same day',
      patientSatisfaction: 4.9
    },
    {
      id: 'orthopedics',
      name: 'Orthopedics',
      icon: Bone,
      image: '/api/placeholder/600/400',
      description: 'Advanced orthopedic care for bones, joints, muscles, and sports injuries using minimally invasive techniques.',
      fullDescription: 'Our Orthopedic Department offers comprehensive care for musculoskeletal conditions. From sports injuries to joint replacements, our specialists use the latest surgical and non-surgical techniques to restore mobility and reduce pain.',
      services: [
        'Joint Replacement Surgery',
        'Sports Medicine',
        'Spine Surgery',
        'Fracture Care',
        'Arthroscopic Surgery',
        'Physical Therapy',
        'Orthopedic Trauma Care',
        'Pediatric Orthopedics'
      ],
      staff: {
        doctors: 7,
        nurses: 20,
        specialists: 10
      },
      contact: {
        phone: '+1 (555) 123-4567',
        extension: '2400',
        location: 'Orthopedic Center - Floor 5',
        hours: 'Mon-Fri: 7AM-6PM, Emergency: 24/7'
      },
      emergencyAvailable: true,
      waitTime: '3-7 days',
      patientSatisfaction: 4.7
    },
    {
      id: 'emergency',
      name: 'Emergency Medicine',
      icon: Activity,
      image: '/api/placeholder/600/400',
      description: '24/7 emergency medical services with trauma care, critical care, and immediate medical intervention.',
      fullDescription: 'Our Emergency Department is staffed 24/7 with board-certified emergency physicians and trauma specialists. We provide immediate care for all medical emergencies and are equipped with advanced life support systems.',
      services: [
        '24/7 Emergency Care',
        'Trauma Center',
        'Critical Care Unit',
        'Emergency Surgery',
        'Cardiac Emergency Care',
        'Stroke Emergency Protocol',
        'Pediatric Emergency Care',
        'Mental Health Crisis Intervention'
      ],
      staff: {
        doctors: 15,
        nurses: 45,
        specialists: 20
      },
      contact: {
        phone: '+1 (555) 911-HELP',
        extension: 'Emergency',
        location: 'Emergency Department - Ground Floor',
        hours: '24/7 - Always Open'
      },
      emergencyAvailable: true,
      waitTime: '< 15 minutes',
      patientSatisfaction: 4.8
    },
    {
      id: 'ophthalmology',
      name: 'Ophthalmology',
      icon: Eye,
      image: '/api/placeholder/600/400',
      description: 'Complete eye care services including cataract surgery, LASIK, retinal care, and vision correction procedures.',
      fullDescription: 'Our Eye Care Center provides comprehensive ophthalmologic services using advanced diagnostic equipment and surgical techniques. We specialize in vision correction, eye diseases, and surgical procedures.',
      services: [
        'Comprehensive Eye Exams',
        'Cataract Surgery',
        'LASIK Vision Correction',
        'Retinal Care',
        'Glaucoma Treatment',
        'Pediatric Eye Care',
        'Oculoplastic Surgery',
        'Emergency Eye Care'
      ],
      staff: {
        doctors: 5,
        nurses: 12,
        specialists: 8
      },
      contact: {
        phone: '+1 (555) 123-4567',
        extension: '2500',
        location: 'Eye Care Center - Floor 3',
        hours: 'Mon-Fri: 8AM-5PM, Sat: 9AM-1PM'
      },
      emergencyAvailable: false,
      waitTime: '1-2 weeks',
      patientSatisfaction: 4.8
    }
  ];

  const selectedDept = departments.find(dept => dept.id === selectedDepartment);

  return (
    <div className="min-h-screen bg-background">
      <HospitalHeader />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Medical{' '}
              <span className="bg-gradient-to-r from-primary-light to-secondary-light bg-clip-text text-transparent">
                Departments
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-8">
              Specialized care across multiple medical disciplines with expert teams and advanced technology.
            </p>
          </div>
        </div>
      </section>

      {/* Departments Navigation */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <Tabs value={selectedDepartment} onValueChange={setSelectedDepartment} className="w-full">
            <div className="mb-8">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-6 h-auto p-1 bg-muted rounded-xl">
                {departments.map((dept) => (
                  <TabsTrigger
                    key={dept.id}
                    value={dept.id}
                    className="flex flex-col items-center p-4 space-y-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg transition-all duration-300"
                  >
                    <dept.icon className="h-6 w-6" />
                    <span className="text-sm font-medium text-center">{dept.name}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {/* Department Details */}
            {departments.map((dept) => (
              <TabsContent key={dept.id} value={dept.id} className="mt-8">
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Main Content */}
                  <div className="lg:col-span-2 space-y-8">
                    {/* Department Overview */}
                    <div className="bg-white rounded-2xl shadow-medium p-8">
                      <div className="flex items-center space-x-4 mb-6">
                        <div className="p-4 bg-gradient-primary rounded-xl shadow-glow">
                          <dept.icon className="h-8 w-8 text-primary-foreground" />
                        </div>
                        <div>
                          <h2 className="text-3xl font-bold text-foreground">{dept.name} Department</h2>
                          <div className="flex items-center space-x-4 mt-2">
                            <div className="flex items-center space-x-1">
                              <Users className="h-4 w-4 text-primary" />
                              <span className="text-sm text-muted-foreground">{dept.staff.doctors} Doctors</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="h-4 w-4 text-secondary" />
                              <span className="text-sm text-muted-foreground">Wait: {dept.waitTime}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Award className="h-4 w-4 text-yellow-500" />
                              <span className="text-sm text-muted-foreground">{dept.patientSatisfaction}/5.0</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                        {dept.fullDescription}
                      </p>

                      {dept.emergencyAvailable && (
                        <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg mb-6">
                          <div className="flex items-center space-x-2">
                            <Activity className="h-5 w-5 text-destructive" />
                            <span className="font-semibold text-destructive">24/7 Emergency Services Available</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Services */}
                    <div className="bg-white rounded-2xl shadow-medium p-8">
                      <h3 className="text-2xl font-bold text-foreground mb-6">Our Services</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        {dept.services.map((service, index) => (
                          <div key={index} className="flex items-center space-x-3 p-3 bg-gradient-subtle rounded-lg">
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                            <span className="text-muted-foreground">{service}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Staff Information */}
                    <div className="bg-white rounded-2xl shadow-medium p-8">
                      <h3 className="text-2xl font-bold text-foreground mb-6">Our Team</h3>
                      <div className="grid md:grid-cols-3 gap-6">
                        <div className="text-center p-4 bg-gradient-subtle rounded-lg">
                          <div className="text-2xl font-bold text-primary">{dept.staff.doctors}</div>
                          <div className="text-sm text-muted-foreground">Doctors</div>
                        </div>
                        <div className="text-center p-4 bg-gradient-subtle rounded-lg">
                          <div className="text-2xl font-bold text-secondary">{dept.staff.nurses}</div>
                          <div className="text-sm text-muted-foreground">Nurses</div>
                        </div>
                        <div className="text-center p-4 bg-gradient-subtle rounded-lg">
                          <div className="text-2xl font-bold text-accent">{dept.staff.specialists}</div>
                          <div className="text-sm text-muted-foreground">Specialists</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Sidebar */}
                  <div className="space-y-6">
                    {/* Contact Information */}
                    <div className="bg-white rounded-2xl shadow-medium p-6">
                      <h3 className="text-xl font-semibold text-foreground mb-4">Contact Information</h3>
                      <div className="space-y-4">
                        <div className="flex items-start space-x-3">
                          <Phone className="h-5 w-5 text-primary mt-1" />
                          <div>
                            <div className="font-medium">{dept.contact.phone}</div>
                            <div className="text-sm text-muted-foreground">Ext: {dept.contact.extension}</div>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <MapPin className="h-5 w-5 text-secondary mt-1" />
                          <div>
                            <div className="font-medium">{dept.contact.location}</div>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <Clock className="h-5 w-5 text-accent mt-1" />
                          <div>
                            <div className="font-medium">Hours</div>
                            <div className="text-sm text-muted-foreground">{dept.contact.hours}</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-gradient-subtle p-6 rounded-2xl">
                      <h3 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h3>
                      <div className="space-y-3">
                        <Button variant="medical" className="w-full">
                          <Calendar className="h-4 w-4 mr-2" />
                          Book Appointment
                        </Button>
                        <Button variant="outline" className="w-full">
                          <Phone className="h-4 w-4 mr-2" />
                          Call Department
                        </Button>
                        <Button variant="secondary" className="w-full">
                          <Users className="h-4 w-4 mr-2" />
                          View Doctors
                        </Button>
                        {dept.emergencyAvailable && (
                          <Button variant="destructive" className="w-full">
                            <Activity className="h-4 w-4 mr-2" />
                            Emergency
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Patient Satisfaction */}
                    <div className="bg-white rounded-2xl shadow-medium p-6 text-center">
                      <h3 className="text-xl font-semibold text-foreground mb-4">Patient Satisfaction</h3>
                      <div className="text-3xl font-bold text-primary mb-2">{dept.patientSatisfaction}/5.0</div>
                      <div className="flex justify-center space-x-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <div
                            key={i}
                            className={`w-4 h-4 rounded-full ${
                              i < Math.floor(dept.patientSatisfaction) ? 'bg-yellow-400' : 'bg-gray-200'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground">Based on patient reviews</p>
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Departments;