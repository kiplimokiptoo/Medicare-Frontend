
import React from 'react'
import { Phone, Mail, Users, Bed, Activity } from 'lucide-react'
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-slate-800">
      {/* Hero */}
      <main>
        <section className="bg-gradient-to-r from-blue-600 to-blue-400 text-white py-12 md:py-20">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">24/7 Trusted Care at Medicare App</h2>
              <p className="mb-6 text-base md:text-lg">Personalized medical care with advanced technology and compassionate staff.</p>
              <div className="flex flex-wrap gap-4">
                <button onClick={() => navigate('/departments')} className="bg-white text-blue-600 px-5 md:px-6 py-2.5 md:py-3 rounded-full font-semibold hover:bg-slate-100">Browse Departments</button>
                <button onClick={() => navigate('/appointment')} className="border border-white px-5 md:px-6 py-2.5 md:py-3 rounded-full hover:bg-white/10">Book Appointment</button>
              </div>
            </div>
            <div>
              <picture>
                <source media="(min-width:1024px)" srcSet="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" />
                <source media="(min-width:640px)" srcSet="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" />
                <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" alt="hospital" className="rounded-xl shadow-lg w-full object-cover h-56 md:h-80 lg:h-96"/>
              </picture>
            </div>
          </div>
        </section>

        {/* Quick stats */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-slate-50 rounded-lg text-center">
              <div className="mx-auto w-12 h-12 bg-blue-600/10 rounded-full flex items-center justify-center mb-3"><Activity className="text-blue-600" size={20}/></div>
              <h3 className="text-2xl font-bold">24/7</h3>
              <p className="text-sm">Emergency Care</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-lg text-center">
              <div className="mx-auto w-12 h-12 bg-blue-600/10 rounded-full flex items-center justify-center mb-3"><Users className="text-blue-600" size={20}/></div>
              <h3 className="text-2xl font-bold">100+</h3>
              <p className="text-sm">Expert Doctors</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-lg text-center">
              <div className="mx-auto w-12 h-12 bg-blue-600/10 rounded-full flex items-center justify-center mb-3"><Bed className="text-blue-600" size={20}/></div>
              <h3 className="text-2xl font-bold">200+</h3>
              <p className="text-sm">Beds Available</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-200 py-8">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-bold">Medicare App</h4>
            <p className="text-sm">Your health, our priority.</p>
          </div>
          <div>
            <h5 className="font-semibold">Contact</h5>
            <p className="text-sm flex items-center gap-2"><Phone size={14}/> +1 (888) 123-4567</p>
            <p className="text-sm flex items-center gap-2"><Mail size={14}/> contact@medicareapp.com</p>
          </div>
          <div>
            <h5 className="font-semibold">Hours</h5>
            <p className="text-sm">Emergency: 24/7</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home

