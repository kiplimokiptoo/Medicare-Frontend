import React, { useState, useEffect } from 'react';
import { Users, Heart, Brain, Stethoscope, Activity, Eye } from 'lucide-react';

const DEPARTMENTS = [
  {
    id: 1,
    name: 'Cardiology',
    description: 'Heart and cardiovascular system care',
    image: 'https://images.unsplash.com/photo-1631217314830-4e5b1cb4dad7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    icon: Heart,
    specialists: 12
  },
  {
    id: 2,
    name: 'Neurology',
    description: 'Brain and nervous system disorders',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    icon: Brain,
    specialists: 8
  },
  {
    id: 3,
    name: 'General Practice',
    description: 'Primary health care and general medical services',
    image: 'https://images.unsplash.com/photo-1579154204601-01d430e8e5a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    icon: Stethoscope,
    specialists: 15
  },
  {
    id: 4,
    name: 'Orthopedics',
    description: 'Bone and joint treatment',
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    icon: Activity,
    specialists: 10
  },
  {
    id: 5,
    name: 'Ophthalmology',
    description: 'Eye care and vision treatment',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5f400f6f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    icon: Eye,
    specialists: 7
  },
  {
    id: 6,
    name: 'Emergency Medicine',
    description: '24/7 emergency and urgent care',
    image: 'https://images.unsplash.com/photo-1579154204001-e7b1eda8e2a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    icon: Users,
    specialists: 20
  }
];

export default function Departments() {
  const [departments, setDepartments] = useState(DEPARTMENTS);
  const [selectedDept, setSelectedDept] = useState(null);

  const handleImageError = (e) => {
    e.target.src = `https://via.placeholder.com/400x300?text=${e.target.alt}`;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-400 text-white py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Our Departments</h1>
          <p className="text-lg md:text-xl opacity-90">
            Comprehensive medical services with expert specialists
          </p>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept) => {
              const Icon = dept.icon;
              return (
                <div
                  key={dept.id}
                  onClick={() => setSelectedDept(dept)}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition cursor-pointer transform hover:scale-105"
                >
                  {/* Department Image */}
                  <div className="relative h-48 overflow-hidden bg-slate-200">
                    <img
                      src={dept.image}
                      alt={dept.name}
                      onError={handleImageError}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <Icon className="text-white mb-2" size={28} />
                    </div>
                  </div>

                  {/* Department Info */}
                  <div className="p-5">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{dept.name}</h3>
                    <p className="text-slate-600 text-sm mb-4">{dept.description}</p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-blue-600 font-semibold">{dept.specialists} Specialists</span>
                      <button className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 text-xs font-semibold">
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Selected Department Modal */}
      {selectedDept && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto">
            <div className="relative h-64">
              <img
                src={selectedDept.image}
                alt={selectedDept.name}
                onError={handleImageError}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-2">{selectedDept.name}</h2>
              <p className="text-slate-600 mb-4">{selectedDept.description}</p>
              <p className="text-sm text-slate-700 mb-6">
                Our {selectedDept.name} department has {selectedDept.specialists} experienced specialists
                ready to provide you with the best care.
              </p>
              <div className="flex gap-3">
                <button className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 font-semibold">
                  Book Appointment
                </button>
                <button
                  onClick={() => setSelectedDept(null)}
                  className="flex-1 bg-slate-200 text-slate-900 py-2 rounded hover:bg-slate-300 font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
