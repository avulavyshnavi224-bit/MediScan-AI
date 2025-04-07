
import React, { useState } from "react";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import DoctorCard from "@/components/Appointment/DoctorCard";
import AppointmentForm from "@/components/Appointment/AppointmentForm";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter } from "lucide-react";

// Mock doctor data
const doctors = [
  {
    id: "dr-1",
    name: "Dr. Sarah Johnson",
    specialty: "General Medicine",
    rating: 4.8,
    availability: ["Today, 2:00 PM", "Tomorrow, 10:30 AM"],
    imageUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=300&h=300&q=80"
  },
  {
    id: "dr-2",
    name: "Dr. Michael Chen",
    specialty: "Cardiology",
    rating: 4.9,
    availability: ["Tomorrow, 1:15 PM", "Wed, 11:00 AM"],
    imageUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=300&h=300&q=80"
  },
  {
    id: "dr-3",
    name: "Dr. Emily Rodriguez",
    specialty: "Pediatrics",
    rating: 4.7,
    availability: ["Thu, 9:30 AM", "Fri, 3:45 PM"],
    imageUrl: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=300&h=300&q=80"
  }
];

const Appointments: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null);
  
  const handleBookAppointment = (doctorId: string) => {
    setSelectedDoctor(doctorId);
  };
  
  const closeAppointmentForm = () => {
    setSelectedDoctor(null);
  };
  
  const filteredDoctors = doctors.filter(doctor => 
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const selectedDoctorData = doctors.find(doctor => doctor.id === selectedDoctor);
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <div className="healthcare-container py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Find a Doctor</h1>
            <p className="text-gray-600">Book appointments with qualified healthcare professionals</p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-3 text-gray-400" />
              <Input
                placeholder="Search by doctor name or specialty"
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" className="flex items-center">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
          </div>
          
          <div className="space-y-4">
            {filteredDoctors.length > 0 ? (
              filteredDoctors.map(doctor => (
                <DoctorCard
                  key={doctor.id}
                  id={doctor.id}
                  name={doctor.name}
                  specialty={doctor.specialty}
                  rating={doctor.rating}
                  availability={doctor.availability}
                  imageUrl={doctor.imageUrl}
                  onClick={handleBookAppointment}
                />
              ))
            ) : (
              <div className="text-center py-10 bg-gray-50 rounded-lg">
                <p className="text-gray-600">No doctors found matching your search.</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
      
      {selectedDoctor && selectedDoctorData && (
        <AppointmentForm
          doctorId={selectedDoctorData.id}
          doctorName={selectedDoctorData.name}
          specialty={selectedDoctorData.specialty}
          onClose={closeAppointmentForm}
        />
      )}
    </div>
  );
};

export default Appointments;
