import React, { useState } from "react";
import {
  Menu,
  X,
  Scissors,
  MapPin,
  Clock,
  Phone,
  Instagram,
  Facebook,
  Twitter,
  Star,
  Calendar,
} from "lucide-react";

const BarberShopLanding = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const services = [
    {
      name: "Classic Haircut",
      price: "$35",
      desc: "Consultation, cut, styling, and hot towel finish.",
    },
    {
      name: "Beard Trim & Sculpt",
      price: "$25",
      desc: "Detailed edging, shaping, and beard oil application.",
    },
    {
      name: "The Royal Shave",
      price: "$45",
      desc: "Traditional straight razor shave with hot lather.",
    },
    {
      name: "Buzz Cut",
      price: "$20",
      desc: "Single guard all over with a clean neck taper.",
    },
    {
      name: "Kids Cut (Under 12)",
      price: "$25",
      desc: "Patient and stylish cuts for the young gentlemen.",
    },
    {
      name: "Full Service Package",
      price: "$70",
      desc: "Haircut, beard trim, and facial massage.",
    },
  ];

  const hours = [
    { day: "Monday", time: "Closed" },
    { day: "Tuesday - Friday", time: "10:00 AM - 7:00 PM" },
    { day: "Saturday", time: "9:00 AM - 5:00 PM" },
    { day: "Sunday", time: "10:00 AM - 4:00 PM" },
  ];

  return (
    <div className="font-sans text-gray-900 bg-white">
      {/* --- Navigation --- */}
      <nav className="fixed w-full z-50 bg-neutral-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center space-x-2">
              <Scissors className="h-8 w-8 text-amber-500" />
              <span className="text-2xl font-bold tracking-wider">
                MARIO'S BARBERSHOP
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <a
                href="#home"
                className="hover:text-amber-500 transition-colors"
              >
                Home
              </a>
              <a
                href="#services"
                className="hover:text-amber-500 transition-colors"
              >
                Services
              </a>
              <a
                href="#location"
                className="hover:text-amber-500 transition-colors"
              >
                Location & Hours
              </a>
              <a
                href="#contact"
                className="hover:text-amber-500 transition-colors"
              >
                Contact
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="focus:outline-none text-white hover:text-amber-500"
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-neutral-800">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 text-center">
              <a
                href="#home"
                onClick={toggleMenu}
                className="block px-3 py-2 hover:bg-neutral-700 hover:text-amber-500"
              >
                Home
              </a>
              <a
                href="#services"
                onClick={toggleMenu}
                className="block px-3 py-2 hover:bg-neutral-700 hover:text-amber-500"
              >
                Services
              </a>
              <a
                href="#location"
                onClick={toggleMenu}
                className="block px-3 py-2 hover:bg-neutral-700 hover:text-amber-500"
              >
                Location
              </a>
              <a
                href="#contact"
                onClick={toggleMenu}
                className="block px-3 py-2 hover:bg-neutral-700 hover:text-amber-500"
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* --- Hero Section --- */}
      <section
        id="home"
        className="relative h-screen flex items-center justify-center bg-neutral-900 text-white"
      >
        {/* Background Image Placeholder */}
        <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
          }}
        ></div>

        <div className="relative z-20 text-center px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            LOOK SHARP.
            <br />
            FEEL SHARP.
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-gray-300 font-light">
            Traditional barbering for the modern gentleman. Experience the art
            of grooming in a relaxed atmosphere.
          </p>
          <a
            href="#contact"
            className="inline-block bg-amber-600 hover:bg-amber-700 text-white font-semibold py-4 px-10 rounded-none uppercase tracking-widest transition-all transform hover:scale-105"
          >
            Book Appointment
          </a>
        </div>
      </section>

      {/* --- Services Section --- */}
      <section id="services" className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">
              OUR SERVICES
            </h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              We don't just cut hair; we curate your look. All services include
              a consultation and a complimentary beverage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex justify-between items-start border-b border-gray-200 pb-4 hover:bg-white p-4 transition-all rounded-lg"
              >
                <div className="pr-4">
                  <h3 className="text-xl font-bold text-neutral-800 uppercase tracking-wide">
                    {service.name}
                  </h3>
                  <p className="text-gray-500 mt-1 text-sm">{service.desc}</p>
                </div>
                <div className="text-xl font-bold text-amber-600">
                  {service.price}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Location & Hours Section --- */}
      <section id="location" className="py-24 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Hours & Info */}
            <div>
              <h2 className="text-4xl font-bold mb-8">VISIT US</h2>
              <div className="space-y-8">
                <div className="flex items-start">
                  <MapPin className="text-amber-500 w-6 h-6 mr-4 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold mb-2">Location</h3>
                    <p className="text-gray-400">
                      123 Barber Street
                      <br />
                      Downtown District, NY 10001
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock className="text-amber-500 w-6 h-6 mr-4 mt-1" />
                  <div className="w-full">
                    <h3 className="text-xl font-bold mb-2">Opening Hours</h3>
                    <ul className="space-y-2 text-gray-400">
                      {hours.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex justify-between max-w-xs border-b border-neutral-800 pb-1"
                        >
                          <span>{item.day}</span>
                          <span>{item.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="text-amber-500 w-6 h-6 mr-4 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold mb-2">Contact</h3>
                    <p className="text-gray-400">
                      (555) 123-4567
                      <br />
                      info@mariosbarbershop.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder - FIXED */}
            <div className="h-96  rounded-lg relative ">
              {/* 1. The Background Text (sits behind the map) */}

              {/* 2. The Map (sits on top with z-10) */}
              <iframe
                className="relative z-10 w-full h-full rounded-lg"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.183948705357!2d-73.98565568459419!3d40.74844797932793!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Map"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* --- Testimonials / Social Proof --- */}
      <section className="py-20 bg-amber-600 text-white grid md:grid-cols-2 gap-3 p-5 justify-center place-content-center px-[350px]">
        <div className=" mx-auto px-4 text-center  p-3 shadow-[1px_1px_3px] shadow-black">
          <div className="flex"></div>
          <blockquote className=" font-serif italic leading-relaxed">
            "The best barber shop in the city. Incredible attention to detail
            and an atmosphere that makes you want to stay all day."
          </blockquote>
          <div className="mt-8 font-bold text-neutral-900 uppercase tracking-widest">
            - Jonathan Doe, Regular Client
          </div>
        </div>
        <div className=" mx-auto px-4 text-center  p-3 shadow-[1px_1px_3px] shadow-black">
          <div className="flex"></div>
          <blockquote className="font-serif italic leading-relaxed">
            "The best barber shop in the city. Incredible attention to detail
            and an atmosphere that makes you want to stay all day."
          </blockquote>
          <div className="mt-8 font-bold text-neutral-900 uppercase tracking-widest">
            - Jonathan Doe, Regular Client
          </div>
        </div>
        <div className=" mx-auto px-4 text-center  p-3 shadow-[1px_1px_3px] shadow-black">
          <div className="flex"></div>
          <blockquote className="font-serif italic leading-relaxed">
            "The best barber shop in the city. Incredible attention to detail
            and an atmosphere that makes you want to stay all day."
          </blockquote>
          <div className="mt-8 font-bold text-neutral-900 uppercase tracking-widest">
            - Jonathan Doe, Regular Client
          </div>
        </div>
        <div className=" mx-auto px-4 text-center  p-3 shadow-[1px_1px_3px] shadow-black">
          <div className="flex"></div>
          <blockquote className="font-serif italic leading-relaxed">
            "The best barber shop in the city. Incredible attention to detail
            and an atmosphere that makes you want to stay all day."
          </blockquote>
          <div className="mt-8 font-bold text-neutral-900 uppercase tracking-widest">
            - Jonathan Doe, Regular Client
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer
        id="contact"
        className="bg-neutral-950 text-gray-400 py-12 border-t border-neutral-900"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                <Scissors className="h-6 w-6 text-amber-500" />
                <span className="text-xl font-bold text-white tracking-wider">
                  MARIO'S BARBERSHOP
                </span>
              </div>
              <p className="text-sm">Precision styling for the modern man.</p>
            </div>

            <div className="flex space-x-6 mb-6 md:mb-0">
              <a href="#" className="hover:text-amber-500 transition-colors">
                <Instagram />
              </a>
              <a href="#" className="hover:text-amber-500 transition-colors">
                <Facebook />
              </a>
              <a href="#" className="hover:text-amber-500 transition-colors">
                <Twitter />
              </a>
            </div>

            <div className="text-center md:text-right">
              <button className="bg-white text-neutral-900 hover:bg-amber-500 hover:text-white px-6 py-2 rounded-full font-bold transition-all flex items-center mx-auto md:mx-0">
                <Calendar className="w-4 h-4 mr-2" />
                Book Now
              </button>
            </div>
          </div>
          <div className="border-t border-neutral-800 mt-10 pt-6 text-center text-sm flex flex-col">
            &copy; {new Date().getFullYear()} MARIO'S BARBERSHOP{" "}
            <span>All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BarberShopLanding;
