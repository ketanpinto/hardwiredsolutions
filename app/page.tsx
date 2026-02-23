"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Menu, X, Home, Wifi, Shield, Phone, Mail, MapPin, ChevronRight, SquareMenu ,  Star, Users, Award, Clock, Sun, Quote } from "lucide-react"
import emailjs from '@emailjs/browser';
import { useRef } from 'react';
import { Typewriter } from 'react-simple-typewriter'
import { motion } from "framer-motion"
import CountUp from "react-countup"





export default function HardwiredSolution() {
  const formRef = useRef<HTMLFormElement>(null);
  const sectionRefs = useRef<HTMLElement[]>([])

    // Assign refs to sections
  const assignSectionRef = (index: number, element: HTMLElement | null) => {
    if (element) {
      sectionRefs.current[index] = element
    }
  }

const sendEmail = (e: React.FormEvent) => {
  e.preventDefault();

  if (!formRef.current) return;

  emailjs
    .sendForm(
      "service_lnadbn7",      
      "template_tuk8rfi",      
      formRef.current,
      "Gbqy2leJf67TVfjeS"       
    )
    .then(
      () => {
        alert("Message sent successfully!");
        formRef.current?.reset();
      },
      (error) => {
        alert("Failed to send message. Please try again.");
        console.error(error);
      }
    );
};

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  return (
    
    <div className="min-h-screen bg-deep-navy text-foreground selection:bg-accent-glow selection:text-white pb-20">
      
      {/* Premium Floating Header */}
      <header
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 max-w-7xl w-[95%] sm:w-auto rounded-full ${
          scrollY > 20 
            ? "bg-surface-50/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-white/10 py-3 px-6" 
            : "bg-surface-50/40 backdrop-blur-md border border-white/5 py-4 px-8"
        }`}
      >
        <div className="flex items-center justify-between gap-12">
          {/* Logo + Title */}
          <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => scrollToSection("home")}>
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-white/20 to-white/5 p-[1px]">
               <div className="absolute inset-0 bg-accent-blue/20 group-hover:bg-accent-blue/40 transition-colors duration-500 blur-xl"></div>
              <img
                src="/hardwired.jpg"
                alt="Hardwired Logo"
                className="h-9 w-9 rounded-[11px] relative z-10"
              />
            </div>
            <span className="text-lg font-bold tracking-tight text-white group-hover:text-glow transition-all duration-300">
              Hardwired Solutions
            </span>
          </div>


          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {["Home", "Services", "About", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-sm font-medium text-slate-300 hover:text-white px-4 py-2 rounded-full hover:bg-white/5 transition-all duration-300"
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex">
             <Button
                onClick={() => scrollToSection("contact")}
                className="bg-white text-black hover:bg-slate-200 h-9 px-5 rounded-full text-sm font-medium transition-transform hover:scale-105"
              >
                Get Started
              </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-slate-300 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMenuOpen && (
          <motion.nav 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-[calc(100%+1rem)] left-0 w-full bg-surface-50/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col space-y-1">
              {["Home", "Services", "About", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="w-full text-left px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 transition-all duration-300 font-medium"
                >
                  {item}
                </button>
              ))}
               <Button
                  onClick={() => scrollToSection("contact")}
                  className="w-full mt-4 bg-white text-black hover:bg-slate-200 py-6 rounded-xl font-semibold text-base"
                >
                  Get Started
                </Button>
            </div>
          </motion.nav>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-deep-navy">
        {/* Deep mesh gradient background base */}
        <div className="absolute inset-0 bg-mesh-dark opacity-100 z-0 pointer-events-none"></div>

        {/* Video Background with highly polished overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden opacity-60">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/fallbackimage.jpg"
            className="w-full h-full object-cover filter brightness-[0.8] contrast-125 saturate-100"
          >
            <source src="/solar.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Radial gradient mask to fade out video edges */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050B14_100%)] opacity-80"></div>
        </div>
        
        {/* Subtle grid pattern for texture */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] z-0 pointer-events-none"></div>
        
        {/* Parallax wrapper */}
        <div
          className="container mx-auto px-4 text-center relative z-10 pt-20"
          style={{
            transform: `translateY(${scrollY * 0.3}px)`,
            opacity: Math.max(0, 1 - scrollY / 700)
          }}
        >
          {/* Glowing badge */}
          {/* Premium Glowing badge */}
          {/* <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center space-x-3 px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md mb-8 group hover:border-white/20 transition-all duration-500"
          >
            <div className="relative">
              <span className="absolute inset-0 rounded-full bg-accent-blue/40 blur-sm animate-pulse"></span>
              <span className="relative flex h-2 w-2 rounded-full bg-accent-blue"></span>
            </div>
            <span className="text-sm font-medium text-slate-300 tracking-wide uppercase">Next-Gen Integration</span>
          </motion.div> */}

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-8xl font-extrabold text-white mb-6 tracking-tight leading-[1.1]"
          >
            <span className="block text-gradient">Smart Solutions for</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 text-glow mt-2 min-h-[1.2em]">
              <Typewriter
                words={['Modern Living', 'Connected Homes', 'Secure Spaces']}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={80}
                deleteSpeed={60}
                delaySpeed={1500}
              />
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl md:text-2xl text-slate-400 mb-10 max-w-3xl mx-auto font-light leading-relaxed text-balance"
          >
            Transform your home with cutting-edge automation, reliable WiFi networks, and advanced security systems
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-5 justify-center items-center"
          >
            <Button
              onClick={() => scrollToSection("services")}
              className="bg-white text-black hover:bg-slate-200 px-8 py-6 rounded-full text-lg font-medium transition-all duration-300 hover:scale-[1.02] shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] w-full sm:w-auto"
            >
              Explore Services
              <ChevronRight className="ml-2 w-5 h-5 text-slate-600" />
            </Button>
            
            <a
              href="/hardwiredsolutions.pdf"
              download
              className="group relative px-8 py-5 w-full sm:w-auto overflow-hidden rounded-full bg-surface-100 border border-white/10 hover:border-white/20 transition-all duration-300 hover:bg-white/5 flex items-center justify-center font-medium text-lg text-white"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              Download Brochure
            </a>
          </motion.div>
        </div>
        
        {/* Bottom fade out gradient */}
        <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-deep-navy to-transparent z-10 pointer-events-none"></div>
      </section>

      {/* Services Section
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-deep-navy mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive technology solutions tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Home size={48} />,
                title: "Home Automation",
                description:
                  "Smart lighting, climate control, and integrated home systems for ultimate convenience and efficiency.",
                features: ["Smart Lighting Control", "Climate Management", "Voice Integration", "Mobile App Control"],
              },
              {
                icon: <Wifi size={48} />,
                title: "WiFi Solutions",
                description:
                  "Enterprise-grade wireless networks designed for reliability, speed, and comprehensive coverage.",
                features: ["High-Speed Networks", "Complete Coverage", "Business Grade", "24/7 Support"],
              },
              {
                icon: <Shield size={48} />,
                title: "CCTV Smart Security",
                description:
                  "Advanced surveillance systems with AI-powered monitoring and real-time alerts for maximum protection.",
                features: ["4K Surveillance", "AI Monitoring", "Remote Access", "Cloud Storage"],
              },
              {
                icon: <Sun size={48} />,
                title: "Solar",
                description:
                  "Substancially save on your energy bills by generating your own electricity..",
                features: ["Shrink your Energy Bills", "Boost your home's value", "Champion the Environment", "Unlock Government Support"],
              },
              {
                icon: <SquareMenu size={48} />,
                title: "Generator",
                description:
                  "Frequent power outages?... We offer generator solutions so you can have an uninterrupted power supply.",
                features: ["Reliable Backup", "Low-noise, fuel-efficient performance", "Wide range of capacities (1kVA - 100+kVA)", "Automatic and manual startup options"],
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-0 bg-gradient-to-br from-ice-blue to-white"
              >
                <CardContent className="p-8">
                  <div className="text-sapphire mb-6 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-deep-navy mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-700">
                        <ChevronRight size={16} className="text-sapphire mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section> */}

{/* Premium Services Section */}
      <section 
        id="services" 
        className="py-32 bg-deep-navy relative overflow-hidden"
        ref={(el) => assignSectionRef(1, el)}
      >
        {/* Glow Effects */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        <div className="absolute top-40 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-40 left-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10 max-w-7xl">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block bg-white/5 border border-white/10 text-slate-300 px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm"
            >
              <span className="text-xs font-bold tracking-widest uppercase">Our Capabilities</span>
            </motion.div>
            <motion.h2 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
              className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight"
            >
              Smart Solutions for Every Need
            </motion.h2>
            <motion.p 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ delay: 0.1 }}
              className="text-lg text-slate-400 leading-relaxed"
            >
              Comprehensive technology solutions tailored to enhance your lifestyle and security
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">
            {[
              {
                icon: <Home size={28} />,
                title: "Home Automation",
                description:
                  "Smart lighting, climate control, and integrated home systems for ultimate convenience and efficiency.",
                features: ["Smart Lighting Control", "Climate Management", "Voice Integration", "Mobile App Control"],
                color: "from-blue-500 to-cyan-400"
              },
              {
                icon: <Wifi size={28} />,
                title: "WiFi Solutions",
                description:
                  "Enterprise-grade wireless networks designed for reliability, speed, and comprehensive coverage.",
                features: ["High-Speed Networks", "Complete Coverage", "Business Grade", "24/7 Support"],
                color: "from-purple-500 to-indigo-400"
              },
              {
                icon: <Shield size={28} />,
                title: "CCTV Smart Security",
                description:
                  "Advanced surveillance systems with AI-powered monitoring and real-time alerts for maximum protection.",
                features: ["4K Surveillance", "AI Monitoring", "Remote Access", "Cloud Storage"],
                color: "from-amber-500 to-orange-400"
              },
              {
                icon: <Sun size={28} />,
                title: "Solar Solutions",
                description:
                  "Substantially save on your energy bills by generating your own electricity.",
                features: ["Shrink your Energy Bills", "Boost your home's value", "Champion the Environment", "Unlock Government Support"],
                color: "from-yellow-400 to-amber-500"
              },
              {
                icon: <SquareMenu size={28} />,
                title: "Generator Systems",
                description:
                  "Frequent power outages?... We offer generator solutions so you can have an uninterrupted power supply.",
                features: ["Reliable Backup", "Low-noise performance", "Wide range of capacities", "Automatic startup"],
                color: "from-emerald-500 to-teal-400"
              },
            ].map((service, index) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                key={index} 
                className="group h-full"
              >
                <Card className="h-full bg-surface-50 border border-white/5 rounded-2xl overflow-hidden transition-all duration-500 hover:border-white/20 hover:bg-surface-100 hover:shadow-card-hover relative">
                  
                  {/* Subtle top border gradient matching the icon color */}
                  <div className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                  <CardContent className="p-8 flex flex-col h-full relative z-10">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-8 bg-gradient-to-br ${service.color} bg-opacity-10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]`}>
                      <div className="text-white drop-shadow-md">
                        {service.icon}
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-3 tracking-wide">{service.title}</h3>
                    <p className="text-slate-400 mb-8 leading-relaxed text-sm flex-grow">{service.description}</p>
                    
                    <ul className="space-y-3 mt-auto">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start text-slate-300">
                          <div className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color} mr-3 shadow-glow flex-shrink-0`}></div>
                          <span className="text-sm font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Premium Stats Section */}
      <section className="relative py-24 bg-[#02050A] border-y border-white/5 overflow-hidden">
        {/* Minimal grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />
        
        <div className="container mx-auto px-6 relative z-10 max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-16 gap-x-8 divide-x divide-white/5">
            {[
              { icon: <Users size={24} className="text-blue-400" />, number: 200, suffix: "+", label: "Happy Clients" },
              { icon: <Award size={24} className="text-cyan-400" />, number: 300, suffix: "+", label: "Projects Completed" },
              { icon: <Star size={24} className="text-yellow-400" />, number: 5, decimals: 1, label: "Average Rating" },
              { icon: <Clock size={24} className="text-emerald-400" />, number: 24, suffix: "/7", label: "Support Available" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center justify-center text-center px-4"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="mb-4 p-3 rounded-full bg-white/5 border border-white/10 shadow-surface">
                  {stat.icon}
                </div>
                <div className="text-4xl md:text-6xl font-black text-white mb-2 tracking-tighter">
                  <CountUp
                    start={0}
                    end={stat.number}
                    duration={4}
                    decimals={stat.decimals || 0}
                    separator=","
                    enableScrollSpy={true}
                    scrollSpyOnce={true}
                  />
                  {stat.suffix && <span className="text-3xl md:text-5xl text-slate-400 ml-1 font-bold">{stat.suffix}</span>}
                </div>
                <div className="text-sm md:text-base font-medium text-slate-500 uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Premium About Section */}
      <section id="about" className="py-32 bg-deep-navy relative overflow-hidden">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight tracking-tight">Why Choose <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Hardwired Solutions?</span></h2>
              <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                With over 5+ years experience in smart technology integration, we deliver cutting-edge solutions that
                enhance your lifestyle and security.
              </p>
              <div className="space-y-5">
                {[
                  "Certified technicians with extensive training",
                  "Custom solutions tailored to your needs",
                  "Comprehensive warranty and support",
                  "Latest technology and equipment",
                ].map((point, index) => (
                  <div key={index} className="flex items-center group">
                    <div className="w-6 h-6 rounded-full bg-blue-500/10 flex items-center justify-center mr-4 group-hover:bg-blue-500/20 transition-colors">
                      <ChevronRight className="text-blue-400" size={14} />
                    </div>
                    <span className="text-slate-300 font-medium group-hover:text-white transition-colors">{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8, delay: 0.2 }}
               className="relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-[2rem] blur opacity-20"></div>
              <div className="relative bg-surface-100 border border-white/10 rounded-[2rem] p-10 md:p-14 text-white shadow-2xl overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                  <Award size={120} />
                </div>
                <h3 className="text-3xl font-bold mb-6 tracking-wide flex items-center gap-3">
                  Our Mission
                </h3>
                <p className="text-slate-300 text-lg leading-relaxed font-light relative z-10">
                  To make advanced technology accessible and reliable for every home and business, creating smarter,
                  safer, and more efficient environments for our clients.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Premium Testimonials Section */}
      <section className="py-32 bg-[#02050A] relative" id="testimonials">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Testimonials</h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">Hear from those who have upgraded to a smarter, more secure environment.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
            >
              <Card className="bg-surface-50 border-white/5 h-full relative overflow-hidden group hover:border-white/10 transition-colors">
                 <div className="absolute top-0 right-0 p-6 opacity-5 transform group-hover:scale-110 transition-transform duration-500">
                    <Quote size={80} fill="currentColor" />
                 </div>
                <CardContent className="p-8 flex flex-col h-full relative z-10">
                  <div className="flex mb-6 gap-1">
                    {[1,2,3,4,5].map(star => <Star key={star} size={16} className="text-yellow-500" fill="currentColor" />)}
                  </div>
                  <blockquote className="text-slate-300 text-lg leading-relaxed mb-8 flex-grow">
                     "Hardwired Solutions transformed our entire home setup. From smart lighting to a rock-solid WiFi network, every detail was handled with precision and care. The team was incredibly knowledgeable and responsive — I can now control my entire house with a single tap!"
                  </blockquote>
                  <div className="flex items-center mt-auto">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm mr-4 shadow-inner">
                      RS
                    </div>
                    <div>
                      <div className="text-white font-semibold">Ritika Sharma</div>
                      <div className="text-sm text-slate-500">Home Automation Client</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="bg-surface-50 border-white/5 h-full relative overflow-hidden group hover:border-white/10 transition-colors">
                 <div className="absolute top-0 right-0 p-6 opacity-5 transform group-hover:scale-110 transition-transform duration-500">
                    <Quote size={80} fill="currentColor" />
                 </div>
                <CardContent className="p-8 flex flex-col h-full relative z-10">
                  <div className="flex mb-6 gap-1">
                    {[1,2,3,4,5].map(star => <Star key={star} size={16} className="text-yellow-500" fill="currentColor" />)}
                  </div>
                  <blockquote className="text-slate-300 text-lg leading-relaxed mb-8 flex-grow">
                     "As a small business owner, I needed a secure and efficient IT setup. Hardwired Solutions not only delivered a flawless network but also ensured my office is protected with top-tier surveillance. Their commitment to innovation and service is unmatched."
                  </blockquote>
                  <div className="flex items-center mt-auto">
                     <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm mr-4 shadow-inner">
                      KF
                    </div>
                    <div>
                      <div className="text-white font-semibold">Keegan Fernandes</div>
                      <div className="text-sm text-slate-500">Business Owner</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>



      {/* Premium Contact Section */}
      <section id="contact" className="py-32 bg-deep-navy relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Get In Touch</h2>
            <p className="text-xl text-slate-400">Ready to transform your space? Let's discuss your project.</p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-2 space-y-8">
              <h3 className="text-2xl font-bold text-white mb-8 tracking-wide">Contact Information</h3>
              <div className="space-y-8">
                {[
                  { icon: <Phone size={22} />, label: "Phone", value: "+91 7620856522" },
                  { icon: <Mail size={22} />, label: "Email", value: "Hardwiredsolutions99@gmail.com" },
                  { icon: <MapPin size={22} />, label: "Address", value: "H.No.413, Salem, Salvador Do Mundo, North Goa 403101" },
                ].map((contact, index) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    key={index} 
                    className="flex items-start group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-surface-100 border border-white/10 flex items-center justify-center mr-6 group-hover:bg-white/5 transition-colors flex-shrink-0 text-blue-400">
                      {contact.icon}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-500 uppercase tracking-widest mb-1">{contact.label}</div>
                      <div className="text-lg text-white font-medium">{contact.value}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <Card className="lg:col-span-3 bg-surface-50 border-white/10 shadow-2xl overflow-hidden rounded-2xl relative">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-500"></div>
              <CardContent className="p-8 md:p-10 relative z-10">
                <h3 className="text-2xl font-bold text-white mb-8">Send us a Message</h3>
                <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-sm font-medium text-slate-400 ml-1">First Name</label>
                       <Input name="first_name" placeholder="John" className="bg-surface-100 border-white/10 text-white placeholder:text-slate-600 focus-visible:ring-accent-blue focus-visible:ring-opacity-50 focus-visible:border-accent-blue transition-all h-12 rounded-xl" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-sm font-medium text-slate-400 ml-1">Last Name</label>
                       <Input name="last_name" placeholder="Doe" className="bg-surface-100 border-white/10 text-white placeholder:text-slate-600 focus-visible:ring-accent-blue focus-visible:ring-opacity-50 focus-visible:border-accent-blue transition-all h-12 rounded-xl" />
                    </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-sm font-medium text-slate-400 ml-1">Email Address</label>
                     <Input name="email" placeholder="john@example.com" type="email" className="bg-surface-100 border-white/10 text-white placeholder:text-slate-600 focus-visible:ring-accent-blue focus-visible:ring-opacity-50 focus-visible:border-accent-blue transition-all h-12 rounded-xl" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-sm font-medium text-slate-400 ml-1">Phone Number</label>
                     <Input name="phone" placeholder="+1 (555) 000-0000" className="bg-surface-100 border-white/10 text-white placeholder:text-slate-600 focus-visible:ring-accent-blue focus-visible:ring-opacity-50 focus-visible:border-accent-blue transition-all h-12 rounded-xl" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-sm font-medium text-slate-400 ml-1">Message</label>
                     <Textarea name="message" placeholder="Tell us about your project..." rows={5} className="bg-surface-100 border-white/10 text-white placeholder:text-slate-600 focus-visible:ring-accent-blue focus-visible:ring-opacity-50 focus-visible:border-accent-blue transition-all rounded-xl resize-none" />
                  </div>
                  <Button type="submit" className="w-full bg-white text-black hover:bg-slate-200 h-14 rounded-xl text-lg font-semibold transition-all duration-300 transform hover:scale-[1.01] mt-4">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>



      {/* Premium Footer */}
      <footer className="bg-[#02050A]/80 text-slate-400 py-16 border-t border-white/5 relative overflow-hidden backdrop-blur-sm">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-1">
              <div className="flex items-center space-x-3 mb-6">
                <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-white/20 to-white/5 p-[1px]">
                  <img
                    src="/hardwired.jpg"
                    alt="Hardwired Logo"
                    className="h-8 w-8 rounded-md relative z-10 grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <span className="text-lg font-bold text-white tracking-tight">Hardwired Solutions</span>
              </div>
              <p className="text-sm leading-relaxed text-slate-500 font-medium">Your trusted partner for smart home technology and security solutions.</p>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-6 uppercase tracking-wider text-sm">Services</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><button onClick={() => scrollToSection("services")} className="hover:text-white transition-colors cursor-pointer">Home Automation</button></li>
                <li><button onClick={() => scrollToSection("services")} className="hover:text-white transition-colors cursor-pointer">WiFi Solutions</button></li>
                <li><button onClick={() => scrollToSection("services")} className="hover:text-white transition-colors cursor-pointer">CCTV Security</button></li>
                <li><button onClick={() => scrollToSection("services")} className="hover:text-white transition-colors cursor-pointer">Smart Integration</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-6 uppercase tracking-wider text-sm">Company</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><button onClick={() => scrollToSection("about")} className="hover:text-white transition-colors cursor-pointer">About Us</button></li>
                <li><a href="#" className="hover:text-white transition-colors cursor-pointer">Our Team</a></li>
                <li><a href="#" className="hover:text-white transition-colors cursor-pointer">Careers</a></li>
                <li><button onClick={() => scrollToSection("contact")} className="hover:text-white transition-colors cursor-pointer">Contact</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-6 uppercase tracking-wider text-sm">Support</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:text-white transition-colors cursor-pointer">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors cursor-pointer">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors cursor-pointer">Warranty</a></li>
                <li><button onClick={() => scrollToSection("contact")} className="hover:text-white transition-colors cursor-pointer">24/7 Support</button></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-medium text-slate-600">
            <p>© {new Date().getFullYear()} Hardwired Solutions. All rights reserved.</p>
            <div className="mt-6 md:mt-0">
              <motion.div 
                className="flex items-center gap-2 group cursor-default text-slate-500 font-medium tracking-tight"
              >
                <span className="opacity-60 text-[11px] uppercase tracking-[0.15em]">Design & Dev by</span>
                <a 
                  href="https://ketanpinto.vercel.app" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="relative py-1 group/link"
                >
                  <span className="text-white hover:text-blue-400 transition-colors duration-300">Ketan Pinto</span>
                  {/* Elegant underline animation */}
                  <div className="absolute -bottom-0.5 left-0 right-0 h-px bg-blue-500/40 scale-x-0 group-hover/link:scale-x-100 transition-transform duration-500 origin-left" />
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
