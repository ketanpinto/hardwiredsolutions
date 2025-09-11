"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Menu, X, Home, Wifi, Shield, Phone, Mail, MapPin, ChevronRight, SquareMenu ,  Star, Users, Award, Clock, Sun } from "lucide-react"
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
    
    <div className="min-h-screen bg-deep-navy">
      
      {/* Header */}

      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrollY > 50 ? "bg-deep-navy/95 backdrop-blur-md shadow-lg" : "bg-transparent"}`}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo + Title */}
            <div className="flex items-center space-x-4">
              <img
                src="/hardwired.jpg"
                alt="Hardwired Logo"
                className="h-10 w-10 rounded-lg"

              />
              <span className="text-2xl font-bold text-white">Hardwired Solutions</span>
            </div>


            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {["Home", "Services", "About", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-white hover:text-powder-blue transition-colors duration-300"
                >
                  {item}
                </button>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4">
              {["Home", "Services", "About", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left py-2 text-white hover:text-powder-blue transition-colors duration-300"
                >
                  {item}
                </button>
              ))}
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
          {/* Video Background */}
  <video
    autoPlay
    loop
    muted
    playsInline
     poster="/fallbackimage.jpg"
    className="absolute top-0 left-0 w-full h-full object-cover z-0"
  >
    <source src="/solar.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>
        <div
          
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        />
        <div className="container mx-auto px-4 text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
  <span className="mr-2">Smart Solutions for</span>
  <span className="block text-powder-blue">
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
</h1>
          <p className="text-xl md:text-2xl text-ice-blue mb-8 max-w-3xl mx-auto">
            Transform your home with cutting-edge automation, reliable WiFi networks, and advanced security systems
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => scrollToSection("services")}
              className="bg-sapphire hover:bg-sapphire/80 text-white px-8 py-3 text-lg transition-all duration-300 transform hover:scale-105"
            >
              Explore Services
              <ChevronRight className="ml-2" size={20} />
            </Button>
            <Button
              onClick={() => scrollToSection("contact")}
              variant="outline"
              className="border-dark-blue text-sapphire hover:bg-powder-blue hover:text-deep-navy px-8 py-3 text-lg transition-all duration-300"
            >
              Contact Us
            </Button>
            <div className=" flex justify-center">
          <a
            href="/hardwiredsolutions.pdf"
            download
            className="inline-block bg-deep-navy text-white hover:bg-powder-blue hover:text-deep-navy/90 px-9 py-2 text-lg rounded-md transition-all duration-300"
          >
            Download Brochure
          </a>
        </div>
        </div>
        </div>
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

{/* Enhanced Services Section */}
        <section 
        id="services" 
        className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden"
        ref={(el) => assignSectionRef(1, el)}
      >
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-deep-navy to-transparent opacity-10"></div>
        
        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-16">
            <div className="inline-block bg-sapphire/10 text-sapphire px-4 py-2 rounded-full mb-4">
              <span className="text-sm font-semibold">OUR SERVICES</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-4">Smart Solutions for Every Need</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive technology solutions tailored to enhance your lifestyle and security
            </p>
          </div>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
            {[
              {
                icon: <Home size={40} />,
                title: "Home Automation",
                description:
                  "Smart lighting, climate control, and integrated home systems for ultimate convenience and efficiency.",
                features: ["Smart Lighting Control", "Climate Management", "Voice Integration", "Mobile App Control"],
                color: "from-blue-500 to-cyan-500"
              },
              {
                icon: <Wifi size={40} />,
                title: "WiFi Solutions",
                description:
                  "Enterprise-grade wireless networks designed for reliability, speed, and comprehensive coverage.",
                features: ["High-Speed Networks", "Complete Coverage", "Business Grade", "24/7 Support"],
                color: "from-purple-500 to-pink-500"
              },
              {
                icon: <Shield size={40} />,
                title: "CCTV Smart Security",
                description:
                  "Advanced surveillance systems with AI-powered monitoring and real-time alerts for maximum protection.",
                features: ["4K Surveillance", "AI Monitoring", "Remote Access", "Cloud Storage"],
                color: "from-amber-500 to-orange-500"
              },
              {
                icon: <Sun size={40} />,
                title: "Solar Solutions",
                description:
                  "Substantially save on your energy bills by generating your own electricity.",
                features: ["Shrink your Energy Bills", "Boost your home's value", "Champion the Environment", "Unlock Government Support"],
                color: "from-yellow-500 to-amber-500"
              },
              {
                icon: <SquareMenu size={40} />,
                title: "Generator Systems",
                description:
                  "Frequent power outages?... We offer generator solutions so you can have an uninterrupted power supply.",
                features: ["Reliable Backup", "Low-noise performance", "Wide range of capacities", "Automatic startup"],
                color: "from-green-500 to-emerald-500"
              },
            ].map((service, index) => (
              <div 
                key={index} 
                className="group relative overflow-hidden"
              >
                <div className="absolute -inset-1 bg-gradient-to-r opacity-75 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur"></div>
                <Card className="relative h-full group-hover:shadow-2xl transition-all duration-500 transform group-hover:-translate-y-2 border-0 bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden">
                  <CardContent className="p-8">
                    <div className={`inline-flex p-3 rounded-xl mb-6 bg-gradient-to-r ${service.color} text-white`}>
                      {service.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">{service.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-gray-700">
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.color} mr-3`}></div>
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Stats Section */}
      <section className="relative py-24 bg-gradient-to-r from-sapphire to-deep-navy overflow-hidden">
  {/* subtle grid overlay */}
  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />

  <div className="container mx-auto px-6 relative z-10">
    <div className="grid md:grid-cols-4 gap-12 text-center">
      {[
        { icon: <Users size={36} />, number: 200, suffix: "+", label: "Happy Clients" },
        { icon: <Award size={36} />, number: 300, suffix: "+", label: "Projects Completed" },
        { icon: <Star size={36} />, number: 5, decimals: 1, label: "Average Rating" },
        { icon: <Clock size={36} />, number: 24, suffix: "/7", label: "Support Available" },
      ].map((stat, index) => (
        <motion.div
          key={index}
          className="text-white flex flex-col items-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.2 }}
          viewport={{ once: true }}
        >
          <div className="text-powder-blue mb-5 flex justify-center">{stat.icon}</div>
          <div className="text-5xl font-extrabold mb-2 tracking-tight">
            <CountUp
              start={0}
              end={stat.number}
              duration={2.5}
              decimals={stat.decimals || 0}
            />
            {stat.suffix && <span>{stat.suffix}</span>}
          </div>
          <div className="text-ice-blue text-lg tracking-wide">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  </div>
</section>


      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-deep-navy mb-6">Why Choose Hardwired Solutions?</h2>
              <p className="text-lg text-gray-600 mb-6">
                With over 5+ years experience in smart technology integration, we deliver cutting-edge solutions that
                enhance your lifestyle and security.
              </p>
              <div className="space-y-4">
                {[
                  "Certified technicians with extensive training",
                  "Custom solutions tailored to your needs",
                  "Comprehensive warranty and support",
                  "Latest technology and equipment",
                ].map((point, index) => (
                  <div key={index} className="flex items-center">
                    <ChevronRight className="text-sapphire mr-3" size={20} />
                    <span className="text-gray-700">{point}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-sapphire to-deep-navy rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-ice-blue">
                  To make advanced technology accessible and reliable for every home and business, creating smarter,
                  safer, and more efficient environments for our clients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* testemonials*/}
<section className="py-20 bg-gray-50" id="testimonials">
  <div className="container mx-auto px-4 text-center">
  <h2 className="text-4xl md:text-5xl font-bold text-deep-navy mb-6">Testimonials</h2>
    <div className="grid md:grid-cols-2 gap-8">
      <blockquote className="bg-white p-8 rounded-lg shadow text-gray-700">
        “"Hardwired Solutions transformed our entire home setup. From smart lighting to a rock-solid WiFi network, every detail was handled with precision and care. The team was incredibly knowledgeable and responsive — I can now control my entire house with a single tap!"”
        <div className="mt-4 text-sm text-gray-500">— Ritika Sharma, Home Automation Client</div>
      </blockquote>
      <blockquote className="bg-white p-8 rounded-lg shadow text-gray-700">
        “"As a small business owner, I needed a secure and efficient IT setup. Hardwired Solutions not only delivered a flawless network but also ensured my office is protected with top-tier surveillance. Their commitment to innovation and service is unmatched."”
        <div className="mt-4 text-sm text-gray-500">— Keegan Fernandes, Business Owner</div>
      </blockquote>
    </div>
  </div>
</section>



      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-deep-navy mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-600">Ready to transform your space? Let's discuss your project.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-deep-navy mb-6">Contact Information</h3>
              <div className="space-y-6">
                {[
                  { icon: <Phone size={24} />, label: "Phone", value: "+91 7620856522" },
                  { icon: <Mail size={24} />, label: "Email", value: "Hardwiredsolutions99@gmail.com" },
                  { icon: <MapPin size={24} />, label: "Address", value: "H.No.413, Salem, Salvador Do Mundo, North Goa 403101" },
                ].map((contact, index) => (
                  <div key={index} className="flex items-center">
                    <div className="text-sapphire mr-4">{contact.icon}</div>
                    <div>
                      <div className="font-semibold text-deep-navy">{contact.label}</div>
                      <div className="text-gray-600">{contact.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>


            

            <Card className="border-0 shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-deep-navy mb-6">Send us a Message</h3>
                <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input name="first_name" placeholder="First Name" className="border-gray-300" />
                  <Input name="last_name" placeholder="Last Name" className="border-gray-300" />
                </div>
                <Input name="email" placeholder="Email Address" type="email" className="border-gray-300" />
                <Input name="phone" placeholder="Phone Number" className="border-gray-300" />
                <Textarea name="message" placeholder="Tell us about your project..." rows={4} className="border-gray-300" />
                <Button type="submit" className="w-full bg-sapphire hover:bg-sapphire/80 text-white py-3 transition-all duration-300">
                  Send Message
                </Button>
              </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>



      {/* Footer */}
      <footer className="bg-deep-navy text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Hardwired Solutions</h3>
              <p className="text-ice-blue">Your trusted partner for smart home technology and security solutions.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-ice-blue">
                <li>Home Automation</li>
                <li>WiFi Solutions</li>
                <li>CCTV Security</li>
                <li>Smart Integration</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-ice-blue">
                <li>About Us</li>
                <li>Our Team</li>
                <li>Careers</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-ice-blue">
                <li>Help Center</li>
                <li>Documentation</li>
                <li>Warranty</li>
                <li>24/7 Support</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-sapphire mt-8 pt-8 text-center text-ice-blue">
            <p> K10 </p>
          </div>
        </div>
      </footer>
    </div>
  )
}



















// "use client"

// import { useState, useEffect, useRef } from "react"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Menu, X, Home, Wifi, Shield, Phone, Mail, MapPin, ChevronRight, SquareMenu, Star, Users, Award, Clock, Sun, Quote } from "lucide-react"
// import emailjs from '@emailjs/browser'
// import { Typewriter } from 'react-simple-typewriter'

// export default function HardwiredSolution() {
//   const formRef = useRef<HTMLFormElement>(null)
//   const [isMenuOpen, setIsMenuOpen] = useState(false)
//   const [scrollY, setScrollY] = useState(0)
//   const [activeService, setActiveService] = useState(0)
//   const sectionRefs = useRef<HTMLElement[]>([])

//   const sendEmail = (e: React.FormEvent) => {
//     e.preventDefault()

//     if (!formRef.current) return

//     emailjs
//       .sendForm(
//         "service_lnadbn7",
//         "template_tuk8rfi",
//         formRef.current,
//         "Gbqy2leJf67TVfjeS"
//       )
//       .then(
//         () => {
//           alert("Message sent successfully!")
//           formRef.current?.reset()
//         },
//         (error) => {
//           alert("Failed to send message. Please try again.")
//           console.error(error)
//         }
//       )
//   }

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrollY(window.scrollY)
      
//       // Update active section for navigation
//       const sections = sectionRefs.current
//       const scrollPosition = window.scrollY + 100
      
//       sections.forEach((section, index) => {
//         if (section && scrollPosition >= section.offsetTop && 
//             scrollPosition < section.offsetTop + section.offsetHeight) {
//           setActiveService(index)
//         }
//       })
//     }
    
//     window.addEventListener("scroll", handleScroll)
//     return () => window.removeEventListener("scroll", handleScroll)
//   }, [])

//   const scrollToSection = (sectionId: string) => {
//     const element = document.getElementById(sectionId)
//     if (element) {
//       element.scrollIntoView({ behavior: "smooth" })
//     }
//     setIsMenuOpen(false)
//   }

//   // Assign refs to sections
//   const assignSectionRef = (index: number, element: HTMLElement | null) => {
//     if (element) {
//       sectionRefs.current[index] = element
//     }
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-deep-navy to-sapphire/20">
//       {/* Enhanced Glass-morph Header */}
//       <header
//         className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 rounded-full backdrop-blur-md border border-white/10 ${
//           scrollY > 50 
//             ? "bg-deep-navy/80 shadow-2xl w-[95%] md:w-auto py-2" 
//             : "bg-deep-navy/40 w-auto py-1"
//         }`}
//       >
//         <div className="container mx-auto px-4">
//           <div className="flex items-center justify-between">
//             {/* Logo + Title */}
//             <div className="flex items-center space-x-3">
//               <div className="relative">
//                 <img
//                   src="/hardwired.jpg"
//                   alt="Hardwired Logo"
//                   className="h-10 w-10 rounded-full border-2 border-white/20 transition-all duration-300 hover:scale-110"
//                 />
//                 <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-emerald-400 rounded-full border-2 border-deep-navy"></div>
//               </div>
//               <span className="text-xl font-bold text-white bg-gradient-to-r from-white to-ice-blue bg-clip-text text-transparent">
//                 Hardwired Solutions
//               </span>
//             </div>

//             {/* Desktop Navigation */}
//             <nav className="hidden md:flex space-x-1 bg-white/5 backdrop-blur-sm rounded-full px-2 py-1 border border-white/5">
//               {["Home", "Services", "About", "Testimonials", "Contact"].map((item, index) => (
//                 <button
//                   key={item}
//                   onClick={() => scrollToSection(item.toLowerCase())}
//                   className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
//                     activeService === index 
//                       ? "bg-sapphire text-white shadow-lg" 
//                       : "text-white/80 hover:text-white hover:bg-white/5"
//                   }`}
//                 >
//                   {item}
//                 </button>
//               ))}
//             </nav>

//             {/* Mobile Menu Button */}
//             <button 
//               className="md:hidden text-white bg-sapphire/30 p-2 rounded-full hover:bg-sapphire/50 transition-all duration-300" 
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//             >
//               {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
//             </button>
//           </div>

//           {/* Mobile Navigation */}
//           {isMenuOpen && (
//             <nav className="md:hidden mt-4 pb-4 bg-deep-navy/95 backdrop-blur-md rounded-2xl p-4 border border-white/10">
//               {["Home", "Services", "About", "Testimonials", "Contact"].map((item, index) => (
//                 <button
//                   key={item}
//                   onClick={() => scrollToSection(item.toLowerCase())}
//                   className={`block w-full text-left py-3 px-4 rounded-lg transition-all duration-300 mb-2 last:mb-0 ${
//                     activeService === index 
//                       ? "bg-sapphire text-white" 
//                       : "text-white/80 hover:text-white hover:bg-white/5"
//                   }`}
//                 >
//                   {item}
//                 </button>
//               ))}
//             </nav>
//           )}
//         </div>
//       </header>

//       {/* Enhanced Hero Section */}
//       <section 
//         id="home" 
//         className="min-h-screen flex items-center justify-center relative overflow-hidden"
//         ref={(el) => assignSectionRef(0, el)}
//       >
//         {/* Video Background with gradient overlay */}
//         <video
//           autoPlay
//           loop
//           muted
//           playsInline
//           poster="/fallbackimage.jpg"
//           className="absolute top-0 left-0 w-full h-full object-cover z-0"
//         >
//           <source src="/solar.mp4" type="video/mp4" />
//           Your browser does not support the video tag.
//         </video>
        
//         <div className="absolute inset-0 bg-gradient-to-b from-deep-navy/70 via-deep-navy/40 to-deep-navy/80 z-1"></div>
        
//         <div className="container mx-auto px-4 text-center relative z-10">
//           <div className="max-w-4xl mx-auto">
//             <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8 border border-white/10">
//               <div className="h-2 w-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></div>
//               <span className="text-ice-blue text-sm">Innovating smart living solutions</span>
//             </div>
            
//             <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
//               <span className="bg-gradient-to-r from-white to-ice-blue bg-clip-text text-transparent">
//                 Smart Solutions for
//               </span>
//               <span className="block text-powder-blue mt-4">
//                 <Typewriter
//                   words={['Modern Living', 'Connected Homes', 'Secure Spaces']}
//                   loop={true}
//                   cursor
//                   cursorStyle="|"
//                   typeSpeed={80}
//                   deleteSpeed={60}
//                   delaySpeed={1500}
//                 />
//               </span>
//             </h1>
            
//             <p className="text-lg md:text-xl text-ice-blue mb-10 max-w-2xl mx-auto leading-relaxed">
//               Transform your home with cutting-edge automation, reliable WiFi networks, and advanced security systems designed for modern living.
//             </p>
            
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <Button
//                 onClick={() => scrollToSection("services")}
//                 className="bg-gradient-to-r from-sapphire to-blue-600 hover:from-blue-600 hover:to-sapphire text-white px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/20"
//               >
//                 Explore Services
//                 <ChevronRight className="ml-2" size={20} />
//               </Button>
              
//               <Button
//                 onClick={() => scrollToSection("contact")}
//                 variant="outline"
//                 className="border-white text-white hover:bg-white hover:text-deep-navy px-8 py-4 rounded-full transition-all duration-300 backdrop-blur-sm"
//               >
//                 Contact Us
//               </Button>
              
//               <a
//                 href="/hardwiredsolutions.pdf"
//                 download
//                 className="inline-flex items-center justify-center bg-white/10 text-white hover:bg-white hover:text-deep-navy px-8 py-4 text-lg rounded-full transition-all duration-300 backdrop-blur-sm border border-white/10"
//               >
//                 Download Brochure
//               </a>
//             </div>
//           </div>
//         </div>
        
//         {/* Animated scroll indicator */}
//         <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
//           <div className="animate-bounce">
//             <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center relative">
//               <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-scroll"></div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Enhanced Services Section */}
//       <section 
//         id="services" 
//         className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden"
//         ref={(el) => assignSectionRef(1, el)}
//       >
//         <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-deep-navy to-transparent opacity-10"></div>
        
//         <div className="container mx-auto px-4 relative">
//           <div className="text-center mb-16">
//             <div className="inline-block bg-sapphire/10 text-sapphire px-4 py-2 rounded-full mb-4">
//               <span className="text-sm font-semibold">OUR SERVICES</span>
//             </div>
//             <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-4">Smart Solutions for Every Need</h2>
//             <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//               Comprehensive technology solutions tailored to enhance your lifestyle and security
//             </p>
//           </div>

//           <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
//             {[
//               {
//                 icon: <Home size={40} />,
//                 title: "Home Automation",
//                 description:
//                   "Smart lighting, climate control, and integrated home systems for ultimate convenience and efficiency.",
//                 features: ["Smart Lighting Control", "Climate Management", "Voice Integration", "Mobile App Control"],
//                 color: "from-blue-500 to-cyan-500"
//               },
//               {
//                 icon: <Wifi size={40} />,
//                 title: "WiFi Solutions",
//                 description:
//                   "Enterprise-grade wireless networks designed for reliability, speed, and comprehensive coverage.",
//                 features: ["High-Speed Networks", "Complete Coverage", "Business Grade", "24/7 Support"],
//                 color: "from-purple-500 to-pink-500"
//               },
//               {
//                 icon: <Shield size={40} />,
//                 title: "CCTV Smart Security",
//                 description:
//                   "Advanced surveillance systems with AI-powered monitoring and real-time alerts for maximum protection.",
//                 features: ["4K Surveillance", "AI Monitoring", "Remote Access", "Cloud Storage"],
//                 color: "from-amber-500 to-orange-500"
//               },
//               {
//                 icon: <Sun size={40} />,
//                 title: "Solar Solutions",
//                 description:
//                   "Substantially save on your energy bills by generating your own electricity.",
//                 features: ["Shrink your Energy Bills", "Boost your home's value", "Champion the Environment", "Unlock Government Support"],
//                 color: "from-yellow-500 to-amber-500"
//               },
//               {
//                 icon: <SquareMenu size={40} />,
//                 title: "Generator Systems",
//                 description:
//                   "Frequent power outages?... We offer generator solutions so you can have an uninterrupted power supply.",
//                 features: ["Reliable Backup", "Low-noise performance", "Wide range of capacities", "Automatic startup"],
//                 color: "from-green-500 to-emerald-500"
//               },
//             ].map((service, index) => (
//               <div 
//                 key={index} 
//                 className="group relative overflow-hidden"
//               >
//                 <div className="absolute -inset-1 bg-gradient-to-r opacity-75 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur"></div>
//                 <Card className="relative h-full group-hover:shadow-2xl transition-all duration-500 transform group-hover:-translate-y-2 border-0 bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden">
//                   <CardContent className="p-8">
//                     <div className={`inline-flex p-3 rounded-xl mb-6 bg-gradient-to-r ${service.color} text-white`}>
//                       {service.icon}
//                     </div>
//                     <h3 className="text-2xl font-bold text-deep-navy mb-4">{service.title}</h3>
//                     <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
//                     <ul className="space-y-3">
//                       {service.features.map((feature, idx) => (
//                         <li key={idx} className="flex items-center text-gray-700">
//                           <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.color} mr-3`}></div>
//                           <span className="text-sm">{feature}</span>
//                         </li>
//                       ))}
//                     </ul>
//                     <div className="mt-6">
//                       <button className="text-sm font-medium text-sapphire hover:text-deep-navy flex items-center transition-all duration-300 group-hover:translate-x-1">
//                         Learn more
//                         <ChevronRight size={16} className="ml-1" />
//                       </button>
//                     </div>
//                   </CardContent>
//                 </Card>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Enhanced Stats Section */}
//       <section className="py-20 bg-gradient-to-r from-sapphire to-deep-navy relative overflow-hidden">
//         <div className="absolute inset-0 bg-grid-white/10"></div>
        
//         <div className="container mx-auto px-4 relative">
//           <div className="grid md:grid-cols-4 gap-8 text-center">
//             {[
//               { icon: <Users size={32} />, number: "500+", label: "Happy Clients" },
//               { icon: <Award size={32} />, number: "750+", label: "Projects Completed" },
//               { icon: <Star size={32} />, number: "4.9", label: "Average Rating" },
//               { icon: <Clock size={32} />, number: "24/7", label: "Support Available" },
//             ].map((stat, index) => (
//               <div key={index} className="text-white p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/15 transition-all duration-300">
//                 <div className="text-powder-blue mb-4 flex justify-center">{stat.icon}</div>
//                 <div className="text-4xl font-bold mb-2">{stat.number}</div>
//                 <div className="text-ice-blue text-sm font-medium">{stat.label}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Enhanced About Section */}
//       <section 
//         id="about" 
//         className="py-24 bg-white relative"
//         ref={(el) => assignSectionRef(2, el)}
//       >
//         <div className="container mx-auto px-4">
//           <div className="grid lg:grid-cols-2 gap-16 items-center">
//             <div>
//               <div className="inline-block bg-sapphire/10 text-sapphire px-4 py-2 rounded-full mb-4">
//                 <span className="text-sm font-semibold">WHY CHOOSE US</span>
//               </div>
//               <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-6">Expert Smart Home Solutions</h2>
//               <p className="text-lg text-gray-600 mb-8 leading-relaxed">
//                 With over 5+ years experience in smart technology integration, we deliver cutting-edge solutions that
//                 enhance your lifestyle and security with reliability and precision.
//               </p>
//               <div className="space-y-5">
//                 {[
//                   "Certified technicians with extensive training",
//                   "Custom solutions tailored to your needs",
//                   "Comprehensive warranty and support",
//                   "Latest technology and equipment",
//                 ].map((point, index) => (
//                   <div key={index} className="flex items-center bg-gray-50 p-4 rounded-xl border border-gray-100">
//                     <div className="bg-sapphire/10 p-2 rounded-full mr-4">
//                       <ChevronRight className="text-sapphire" size={16} />
//                     </div>
//                     <span className="text-gray-700 font-medium">{point}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
            
//             <div className="relative">
//               <div className="bg-gradient-to-br from-sapphire to-deep-navy rounded-2xl p-10 text-white shadow-2xl">
//                 <div className="absolute -top-4 -right-4 bg-white text-sapphire p-3 rounded-full shadow-lg">
//                   <Award size={24} />
//                 </div>
//                 <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
//                 <p className="text-ice-blue leading-relaxed">
//                   To make advanced technology accessible and reliable for every home and business, creating smarter,
//                   safer, and more efficient environments for our clients through innovation and excellence.
//                 </p>
//               </div>
              
//               <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-powder-blue/20 rounded-full blur-2xl"></div>
//               <div className="absolute -top-6 -right-6 w-24 h-24 bg-sapphire/20 rounded-full blur-2xl"></div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Enhanced Testimonials */}
//       <section 
//         id="testimonials" 
//         className="py-24 bg-gray-50 relative"
//         ref={(el) => assignSectionRef(3, el)}
//       >
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-16">
//             <div className="inline-block bg-sapphire/10 text-sapphire px-4 py-2 rounded-full mb-4">
//               <span className="text-sm font-semibold">CLIENT TESTIMONIALS</span>
//             </div>
//             <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-4">What Our Clients Say</h2>
//             <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//               Hear from homeowners and businesses who have transformed their spaces with our solutions
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 gap-8">
//             <div className="relative">
//               <div className="absolute -top-4 -left-4 text-sapphire/10">
//                 <Quote size={80} />
//               </div>
//               <blockquote className="bg-white p-8 rounded-2xl shadow-lg text-gray-700 relative z-10">
//                 <div className="flex text-amber-400 mb-4">
//                   {[...Array(5)].map((_, i) => (
//                     <Star key={i} size={20} fill="currentColor" />
//                   ))}
//                 </div>
//                 <p className="mb-6 text-lg leading-relaxed">"Hardwired Solutions transformed our entire home setup. From smart lighting to a rock-solid WiFi network, every detail was handled with precision and care. The team was incredibly knowledgeable and responsive — I can now control my entire house with a single tap!"</p>
//                 <div className="flex items-center">
//                   <div className="bg-gradient-to-br from-sapphire to-deep-navy w-12 h-12 rounded-full flex items-center justify-center text-white font-bold mr-4">
//                     RS
//                   </div>
//                   <div>
//                     <div className="font-semibold text-deep-navy">Ritika Sharma</div>
//                     <div className="text-sm text-gray-500">Home Automation Client</div>
//                   </div>
//                 </div>
//               </blockquote>
//             </div>
            
//             <div className="relative">
//               <div className="absolute -top-4 -left-4 text-sapphire/10">
//                 <Quote size={80} />
//               </div>
//               <blockquote className="bg-white p-8 rounded-2xl shadow-lg text-gray-700 relative z-10">
//                 <div className="flex text-amber-400 mb-4">
//                   {[...Array(5)].map((_, i) => (
//                     <Star key={i} size={20} fill="currentColor" />
//                   ))}
//                 </div>
//                 <p className="mb-6 text-lg leading-relaxed">"As a small business owner, I needed a secure and efficient IT setup. Hardwired Solutions not only delivered a flawless network but also ensured my office is protected with top-tier surveillance. Their commitment to innovation and service is unmatched."</p>
//                 <div className="flex items-center">
//                   <div className="bg-gradient-to-br from-sapphire to-deep-navy w-12 h-12 rounded-full flex items-center justify-center text-white font-bold mr-4">
//                     KF
//                   </div>
//                   <div>
//                     <div className="font-semibold text-deep-navy">Keegan Fernandes</div>
//                     <div className="text-sm text-gray-500">Business Owner</div>
//                   </div>
//                 </div>
//               </blockquote>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Enhanced Contact Section */}
//       <section 
//         id="contact" 
//         className="py-24 bg-white relative overflow-hidden"
//         ref={(el) => assignSectionRef(4, el)}
//       >
//         <div className="absolute top-0 right-0 w-96 h-96 bg-sapphire/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        
//         <div className="container mx-auto px-4 relative">
//           <div className="text-center mb-16">
//             <div className="inline-block bg-sapphire/10 text-sapphire px-4 py-2 rounded-full mb-4">
//               <span className="text-sm font-semibold">GET IN TOUCH</span>
//             </div>
//             <h2 className="text-3xl md:text-4xl font-bold text-deep-navy mb-4">Let's Start Your Project</h2>
//             <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//               Ready to transform your space? Contact us for a consultation today.
//             </p>
//           </div>

//           <div className="grid lg:grid-cols-2 gap-12">
//             <div>
//               <h3 className="text-2xl font-bold text-deep-navy mb-8">Contact Information</h3>
//               <div className="space-y-6">
//                 {[
//                   { icon: <Phone size={24} />, label: "Phone", value: "+91 7620856522" },
//                   { icon: <Mail size={24} />, label: "Email", value: "Hardwiredsolutions99@gmail.com" },
//                   { icon: <MapPin size={24} />, label: "Address", value: "H.No.413, Salvador Do Mundo, North Goa 403101" },
//                 ].map((contact, index) => (
//                   <div key={index} className="flex items-start bg-gray-50 p-5 rounded-xl border border-gray-100">
//                     <div className="text-sapphire bg-white p-3 rounded-lg shadow-sm mr-5">
//                       {contact.icon}
//                     </div>
//                     <div>
//                       <div className="font-semibold text-deep-navy mb-1">{contact.label}</div>
//                       <div className="text-gray-600">{contact.value}</div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
              
//               <div className="mt-10 bg-gradient-to-r from-sapphire to-deep-navy p-6 rounded-2xl text-white">
//                 <h4 className="font-bold text-lg mb-3">Business Hours</h4>
//                 <p className="text-ice-blue">Monday - Friday: 9:00 AM - 6:00 PM</p>
//                 <p className="text-ice-blue">Saturday: 10:00 AM - 4:00 PM</p>
//                 <p className="text-ice-blue">Sunday: Emergency support only</p>
//               </div>
//             </div>

//             <Card className="border-0 shadow-xl rounded-2xl overflow-hidden">
//               <CardContent className="p-8">
//                 <h3 className="text-2xl font-bold text-deep-navy mb-6">Send us a Message</h3>
//                 <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
//                   <div className="grid md:grid-cols-2 gap-4">
//                     <div>
//                       <Input name="first_name" placeholder="First Name" className="border-gray-300 rounded-lg h-12 focus:border-sapphire" />
//                     </div>
//                     <div>
//                       <Input name="last_name" placeholder="Last Name" className="border-gray-300 rounded-lg h-12 focus:border-sapphire" />
//                     </div>
//                   </div>
//                   <Input name="email" placeholder="Email Address" type="email" className="border-gray-300 rounded-lg h-12 focus:border-sapphire" />
//                   <Input name="phone" placeholder="Phone Number" className="border-gray-300 rounded-lg h-12 focus:border-sapphire" />
//                   <Textarea name="message" placeholder="Tell us about your project..." rows={5} className="border-gray-300 rounded-lg focus:border-sapphire" />
//                   <Button 
//                     type="submit" 
//                     className="w-full bg-gradient-to-r from-sapphire to-blue-600 hover:from-blue-600 hover:to-sapphire text-white py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-blue-500/20"
//                   >
//                     Send Message
//                   </Button>
//                 </form>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </section>

//       {/* Enhanced Footer */}
//       <footer className="bg-deep-navy text-white pt-16 pb-8 relative overflow-hidden">
//         <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-sapphire/20 to-transparent"></div>
        
//         <div className="container mx-auto px-4 relative">
//           <div className="grid md:grid-cols-4 gap-8 mb-12">
//             <div>
//               <div className="flex items-center space-x-3 mb-6">
//                 <img
//                   src="/hardwired.jpg"
//                   alt="Hardwired Logo"
//                   className="h-10 w-10 rounded-full border-2 border-white/20"
//                 />
//                 <span className="text-xl font-bold">Hardwired Solutions</span>
//               </div>
//               <p className="text-ice-blue text-sm mb-6 leading-relaxed">
//                 Your trusted partner for smart home technology and security solutions. Transforming spaces with innovation and reliability.
//               </p>
//               <div className="flex space-x-4">
//                 {[/* Social icons would go here */].map((_, i) => (
//                   <div key={i} className="bg-sapphire/30 hover:bg-sapphire/50 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer">
//                     <div className="w-5 h-5 bg-white/70 rounded"></div>
//                   </div>
//                 ))}
//               </div>
//             </div>
            
//             <div>
//               <h4 className="font-semibold mb-6 text-lg">Services</h4>
//               <ul className="space-y-3 text-ice-blue text-sm">
//                 {["Home Automation", "WiFi Solutions", "CCTV Security", "Solar Solutions", "Generator Systems"].map((service, i) => (
//                   <li key={i} className="hover:text-white transition-colors duration-300 cursor-pointer">
//                     {service}
//                   </li>
//                 ))}
//               </ul>
//             </div>
            
//             <div>
//               <h4 className="font-semibold mb-6 text-lg">Company</h4>
//               <ul className="space-y-3 text-ice-blue text-sm">
//                 {["About Us", "Our Team", "Careers", "Blog", "Contact"].map((item, i) => (
//                   <li key={i} className="hover:text-white transition-colors duration-300 cursor-pointer">
//                     {item}
//                   </li>
//                 ))}
//               </ul>
//             </div>
            
//             <div>
//               <h4 className="font-semibold mb-6 text-lg">Support</h4>
//               <ul className="space-y-3 text-ice-blue text-sm">
//                 {["Help Center", "Documentation", "Warranty", "24/7 Support", "FAQ"].map((item, i) => (
//                   <li key={i} className="hover:text-white transition-colors duration-300 cursor-pointer">
//                     {item}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
          
//           <div className="border-t border-sapphire/30 pt-8 text-center">
//             <p className="text-ice-blue text-sm">© {new Date().getFullYear()} Hardwired Solutions. All rights reserved.</p>
//           </div>
//         </div>
//       </footer>

//       <style jsx>{`
//         @keyframes scroll {
//           0% { transform: translateY(0); opacity: 1; }
//           100% { transform: translateY(10px); opacity: 0; }
//         }
//         .animate-scroll {
//           animation: scroll 2s infinite;
//         }
//         .bg-grid-white\/10 {
//           background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(255 255 255 / 0.1)'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e");
//         }
//       `}</style>
//     </div>
//   )
// }