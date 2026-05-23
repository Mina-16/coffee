"use client";
import { useState, ChangeEvent, FormEvent } from "react";
import { BookingForm } from "../types";

const initialForm: BookingForm = {
  name: "", email: "", persons: "", date: "", time: "", message: "",
};

const inputClass =
  "block w-full my-4 px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#c7a17a] transition-colors text-sm";

const Contact = () => {
  const [form, setForm] = useState<BookingForm>(initialForm);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    console.log("Booking submitted:", form);
  };

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <span className="text-[#c7a17a] text-lg">What Happens Here</span>
          <h2 className="font-['Oswald'] text-3xl md:text-4xl font-normal uppercase text-gray-700">
            Reservation Area
          </h2>
        </div>

        {/* Stack map on top of form on mobile; side-by-side on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1.4fr]">
          <div className="w-full h-64 sm:h-80 md:min-h-[450px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d221006.1698612226!2d31.349486816406237!3d30.059187499999993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583d97a2066ded%3A0x957b9f4f347a0a28!2sCosta%20Coffee!5e0!3m2!1sen!2seg!4v1777568546848!5m2!1sen!2seg"
              className="w-full h-full"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="location-map"
            />
          </div>

          <div className="bg-[#fbfbfb] p-6 sm:p-10">
            <h3 className="font-['Oswald'] text-2xl uppercase font-medium text-gray-700 mb-4">
              Book a Table
            </h3>
            <form onSubmit={handleSubmit}>
              {/* Name + Email side by side on sm+ */}
              <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-4 md:grid-cols-1 lg:grid-cols-2">
                <input type="text"  name="name"  placeholder="Your Name"  value={form.name}  onChange={handleChange} className={inputClass} />
                <input type="email" name="email" placeholder="Your Email" value={form.email} onChange={handleChange} className={inputClass} />
              </div>

              {/* Persons + Date + Time row on sm+ */}
              <div className="grid grid-cols-1 sm:grid-cols-3 sm:gap-x-4 md:grid-cols-1 lg:grid-cols-3">
                <input type="number" name="persons" placeholder="Persons" value={form.persons} onChange={handleChange} className={inputClass} />
                <input type="date"   name="date"                          value={form.date}    onChange={handleChange} className={inputClass} />
                <input type="time"   name="time"                          value={form.time}    onChange={handleChange} className={inputClass} />
              </div>

              <textarea
                name="message"
                placeholder="Your Message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                className={inputClass}
              />
              <button
                type="submit"
                className="w-full bg-[#1f2226] text-white py-4 md:py-5 uppercase tracking-widest text-sm font-medium transition-colors duration-300 hover:bg-[#c7a17a] cursor-pointer"
              >
                Book a Table
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;