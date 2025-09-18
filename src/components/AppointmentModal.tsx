import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Clock, User, Phone, Mail, MessageCircle, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AppointmentModal: React.FC<AppointmentModalProps> = ({ isOpen, onClose }) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    phone: '',
    email: '',
    department: '',
    doctor: '',
    date: '',
    time: '',
    symptoms: ''
  });

  const departments = [
    "Cardiology",
    "Neurology", 
    "Orthopedics",
    "Pediatrics",
    "General Medicine",
    "Emergency Care",
    "Ophthalmology",
    "Dermatology"
  ];

  const timeSlots = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
    "11:00 AM", "11:30 AM", "02:00 PM", "02:30 PM",
    "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM"
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSuccess(true);

    toast({
      title: "Appointment Requested Successfully!",
      description: "We'll contact you within 2 hours to confirm your appointment.",
    });

    // Reset after showing success
    setTimeout(() => {
      setIsSuccess(false);
      setFormData({
        name: '', age: '', phone: '', email: '', department: '', 
        doctor: '', date: '', time: '', symptoms: ''
      });
      onClose();
    }, 3000);
  };

  const isFormValid = formData.name && formData.phone && formData.department && formData.date && formData.time;

  if (isSuccess) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-md">
          <div className="text-center py-8">
            <div className="mx-auto w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Appointment Requested!
            </h3>
            <p className="text-muted-foreground mb-6">
              Thank you for choosing MediCare. We'll contact you within 2 hours to confirm your appointment details.
            </p>
            <Button variant="success" onClick={onClose} className="w-full">
              Done
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="text-center pb-4">
          <DialogTitle className="text-2xl font-bold">
            Book Your{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Appointment
            </span>
          </DialogTitle>
          <p className="text-muted-foreground">Fill in your details and we'll confirm your appointment</p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name" className="text-sm font-medium flex items-center mb-2">
                <User className="h-4 w-4 mr-2 text-primary" />
                Full Name *
              </Label>
              <Input
                id="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                required
                className="h-11"
              />
            </div>
            <div>
              <Label htmlFor="age" className="text-sm font-medium mb-2 block">
                Age
              </Label>
              <Input
                id="age"
                type="number"
                placeholder="Enter your age"
                value={formData.age}
                onChange={(e) => handleInputChange('age', e.target.value)}
                className="h-11"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="phone" className="text-sm font-medium flex items-center mb-2">
                <Phone className="h-4 w-4 mr-2 text-primary" />
                Phone Number *
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                required
                className="h-11"
              />
            </div>
            <div>
              <Label htmlFor="email" className="text-sm font-medium flex items-center mb-2">
                <Mail className="h-4 w-4 mr-2 text-primary" />
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="h-11"
              />
            </div>
          </div>

          {/* Appointment Details */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium mb-2 block">
                Department *
              </Label>
              <Select onValueChange={(value) => handleInputChange('department', value)} required>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((dept) => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-sm font-medium mb-2 block">
                Preferred Doctor
              </Label>
              <Input
                placeholder="Any specific doctor?"
                value={formData.doctor}
                onChange={(e) => handleInputChange('doctor', e.target.value)}
                className="h-11"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="date" className="text-sm font-medium flex items-center mb-2">
                <Calendar className="h-4 w-4 mr-2 text-primary" />
                Preferred Date *
              </Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => handleInputChange('date', e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                required
                className="h-11"
              />
            </div>
            <div>
              <Label className="text-sm font-medium flex items-center mb-2">
                <Clock className="h-4 w-4 mr-2 text-primary" />
                Preferred Time *
              </Label>
              <Select onValueChange={(value) => handleInputChange('time', value)} required>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Select time slot" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map((time) => (
                    <SelectItem key={time} value={time}>{time}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="symptoms" className="text-sm font-medium flex items-center mb-2">
              <MessageCircle className="h-4 w-4 mr-2 text-primary" />
              Symptoms or Reason for Visit
            </Label>
            <Textarea
              id="symptoms"
              placeholder="Please describe your symptoms or reason for the appointment"
              value={formData.symptoms}
              onChange={(e) => handleInputChange('symptoms', e.target.value)}
              rows={3}
              className="resize-none"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-4 border-t">
            <Button
              type="submit"
              variant="medical"
              size="lg"
              className="w-full"
              disabled={!isFormValid || isSubmitting}
            >
              {isSubmitting ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                  Processing Request...
                </div>
              ) : (
                <>
                  <Calendar className="h-5 w-5 mr-2" />
                  Request Appointment
                </>
              )}
            </Button>
            <p className="text-xs text-muted-foreground text-center mt-2">
              * Required fields. We'll confirm your appointment within 2 hours.
            </p>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AppointmentModal;