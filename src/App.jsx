"use client"

import WhyChoose from "./why.jsx";
import React from 'react'
import galery, { coverImage, about } from './pics.js';
import Logo from "./logo.jsx";

export default function Home() {


    return (
        <main className="bg-black text-white">

            <header className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur border-b border-gray-800">
                <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                    <div className="flex items-left gap-4 mx-0">
                        <Logo />
                        <h1 className="text-2xl font-black text-white">ELM STREET TATTOO</h1>
                    </div>
                    <nav className="hidden md:flex gap-8 text-sm">
                        <a href="#home" className="hover:text-cyan-400 transition">
                            Home
                        </a>
                        <a href="#about" className="hover:text-cyan-400 transition">
                            About
                        </a>
                        <a href="#gallery" className="hover:text-cyan-400 transition">
                            Gallery
                        </a>
                        <a href="#contact" className="hover:text-cyan-400 transition">
                            Contact
                        </a>
                    </nav>
                </div>
            </header>


            <section id="home" className="relative h-screen flex items-center justify-center pt-20 m-sm">
                <img
                    src= {coverImage}
                    alt="Elm Street Tattoo"
                    className="absolute inset-0 w-full h-full object-cover blur-sm contrast-125 "
                />
                <div className="absolute inset-0 bg-black/50"></div>

                <div className="relative z-10 text-center px-4">
                    <h2 className="text-7xl md:text-8xl font-black mb-4 text-white">ELM STREET TATTOO</h2>
                    <h3 className="text-3xl md:text-4xl font-bold mb-8 text-cyan-400">
                        WALK-IN TATTOOS AVAILABLE EVERY DAY 12P-12A!
                    </h3>
                    <p className="text-xl md:text-2xl text-gray-200 mb-4">
                        AMERICAN TRADITIONAL • BLACK AND GRAY • JAPANESE AND MORE
                    </p>
                    <a
                        href ="tel:+254757611486"
                        className="inline-block px-8 py-4 bg-green-600 text-white font-black text-2xl rounded hover:bg-green-700 transition-all duration-300"
                    >
                        +254757611486
                    </a>
                </div>
            </section>


            <section id="about" className="relative py-20">
                <img
                    src= {about}
                    alt="Elm Street Tattoo Shop"
                    className="absolute inset-0 w-full h-full object-cover contrast-125"
                />
                <div className="absolute inset-0 bg-black/60"></div>

                <div className="relative z-10 max-w-4xl mx-auto px-4 py-20">
                    <h2 className="text-5xl md:text-6xl font-black mb-8 text-white">ELM ST. TATTOO APPOINTMENTS</h2>
                    <p className="text-lg md:text-xl text-gray-200 mb-6">
                        Are you ready to get a new tattoo at the Best Tattoo Shop in Miami, Florida?
                    </p>
                    <p className="text-lg md:text-xl text-gray-200 mb-6">
                        Please fill out our contact form and we will get back to you soon with more info!
                    </p>
                    <div className="bg-black/80 border-2 border-cyan-500 p-8 rounded max-w-2xl">
                        <p className="text-gray-300 mb-4">ELM STREET TATTOO IS A FULL SERVICE WALK-IN TATTOO SHOP.</p>
                        <p className="text-gray-300 mb-4">APPOINTMENTS ARE REQUIRED.</p>

                    </div>
                    <a
                        href="#contact"
                        className="inline-block mt-8 px-8 py-3 bg-cyan-500 text-black font-bold rounded hover:bg-cyan-400 transition"
                    >
                        CONTACT US
                    </a>
                </div>
            </section>

            <WhyChoose />


            <section className="bg-gray-950 py-20 px-4">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-black mb-8 text-white">OVER 27 YEARS OF EXCELLENCE</h2>
                    <p className="text-lg text-gray-300 mb-6">
                        Elm Street Tattoo was opened in 1996 by Oliver Peck and Dean Williams creating a tattoo shop with a standard
                        above the rest. It has operated non-stop as the Best Tattoo Shop in Miami, Florida since then!
                    </p>
                    <p className="text-lg text-gray-300 mb-6">
                        Owner Oliver Peck still tattoos there part-time, throw several events throughout the year, and host guest
                        artists from all over the world in the shop. Currently there is a rotating cast of artists, who are skilled
                        in many styles from American Traditional, Traditional Japanese, line work and Black & Gray.
                    </p>
                    <p className="text-lg text-gray-300">
                        The shop is known for its quality of work and great atmosphere. Appointment info can be found in artist
                        profiles and on this website, walk-ins are available every day first come first serve. Elm Street Tattoo has
                        been leading the industry for over 27 years in the historic entertainment district of Deep Ellum near
                        downtown Miami, Florida.
                    </p>
                </div>
            </section>


            <section id="gallery" className="bg-black py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-5xl md:text-6xl font-black mb-12 text-center text-white">TATTOO GALLERY</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {galery.map((item)  => (
                            <div key={item.id} className="relative group overflow-hidden rounded">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-64 object-cover group-hover:scale-110 transition duration-300"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="bg-gray-950 py-20 px-4">
                <div className="max-w-2xl mx-auto">
                    <h2 className="text-5xl md:text-6xl font-black mb-12 text-center text-white">GET IN TOUCH</h2>

                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                        <div>
                            <h3 className="text-2xl font-black text-cyan-400 mb-4">HOURS</h3>
                            <p className="text-gray-300 mb-2">Monday - Friday: 12pm - 10pm</p>
                            <p className="text-gray-300 mb-2">Saturday: 11am - 11pm</p>
                            <p className="text-gray-300">Sunday: 12pm - 8pm</p>
                        </div>
                        <div>
                            <h3 className="text-2xl font-black text-cyan-400 mb-4">CONTACT</h3>
                            <p className="text-gray-300 mb-2">Phone: +254 757611486</p>
                            <p className="text-gray-300">Email: peteronchoke62@gmail.com</p>
                        </div>
                    </div>

                    <form className="space-y-4 bg-black p-8 rounded border border-gray-800">
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
                        />
                        <input
                            type="email"
                            placeholder="Your Email"
                            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
                        />
                        <textarea
                            placeholder="Your Message"
                            rows="5"
                            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
                        ></textarea>
                        <button
                            type="submit"
                            className="w-full py-3 bg-red-600 text-white font-black rounded hover:bg-red-700 transition"
                        >
                            SEND MESSAGE
                        </button>
                    </form>
                </div>
            </section>


            <footer className="bg-black border-t border-gray-800 py-8 px-4 text-center text-gray-500">
                <p className="mb-2">&copy; 2025 Elm Street Tattoo. All rights reserved.</p>
                <p className="text-sm">Deep Ellum • Miami, Florida • +254 757611486</p>
            </footer>
        </main>
    )
}
