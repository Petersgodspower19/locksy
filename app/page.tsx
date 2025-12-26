"use client";

import { useRouter } from "next/navigation";
import { Shield, Database, Copy, Clock, Lock, Key, Eye, Zap, Check, ArrowRight, Smartphone, Monitor, Globe, Star, Users, Award } from "lucide-react";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function GettingStartedPage() {
  const router = useRouter();
const [scrolled, setScrolled] = React.useState(false);

useEffect(() => {
  const handleScroll = () => {
    // If scrolled more than 10px, set to true
    if (window.scrollY > 10) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  // 1. Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration in ms
      once: true,     // Whether animation should happen only once - while scrolling down
      easing: 'ease-out-cubic',
    });
  }, []);

  const features = [
    {
      icon: Database,
      title: "Offline First",
      description: "All your passwords are stored locally on your device using IndexedDB. No cloud, no servers, no internet required. Your data stays on your device, always.",
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: Lock,
      title: "Military-Grade Encryption",
      description: "AES-256-GCM encryption with PBKDF2 key derivation (100,000 iterations). The same encryption standard used by governments and military for classified information.",
      color: "from-violet-500 to-fuchsia-500"
    },
    {
      icon: Copy,
      title: "Smart Clipboard",
      description: "Copy credentials with one click. Auto-clears from clipboard after 3 seconds to prevent unauthorized access. Secure by design, convenient by nature.",
      color: "from-emerald-500 to-teal-500"
    },
    {
      icon: Clock,
      title: "Auto-Lock Protection",
      description: "Vault automatically locks after 5 minutes of inactivity. Protects against walk-away attacks and unauthorized access when you step away.",
      color: "from-rose-500 to-pink-500"
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Create Master Password",
      description: "Set up a strong master password that will be your vault key. This is the only password you need to remember.",
      icon: Key
    },
    {
      number: "02",
      title: "Add Your Credentials",
      description: "Store all your website logins, usernames, emails, and passwords. Add notes for additional context.",
      icon: Shield
    },
    {
      number: "03",
      title: "Access Anytime",
      description: "Unlock your vault with your master password whenever you need it. Search, copy, and manage with ease.",
      icon: Eye
    },
    {
      number: "04",
      title: "Stay Secure",
      description: "Lock your vault when done. Your data is encrypted and protected, accessible only by you.",
      icon: Check
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 overflow-x-hidden">
      {/* Navigation */}
      <nav 
  className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
    scrolled 
      ? "bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-sm py-3 sm:py-4" 
      : "bg-transparent border-transparent shadow-none py-5 sm:py-6"
  }`}
  data-aos="fade-down"
>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg sm:rounded-xl shadow-lg shadow-indigo-500/25">
              <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Locksy
            </span>
          </div>
          <button
            onClick={() => router.push("/setup")}
            className="px-4 sm:px-6 py-2 sm:py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-sm sm:text-base rounded-lg font-semibold transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 flex items-center gap-1.5 sm:gap-2"
          >
            <span className="hidden sm:inline">Get Started</span>
            <span className="sm:hidden">Start</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16">
            <div 
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-indigo-50 border border-indigo-200 rounded-full mb-4 sm:mb-6"
              data-aos="fade-up"
            >
              <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-600" />
              <span className="text-xs sm:text-sm font-medium text-indigo-600">Secure • Private • Offline</span>
            </div>
            
            <h1 
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight px-4"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Your Personal
              <span className="block bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mt-1 sm:mt-2">
                Password Vault
              </span>
            </h1>
            
            <p 
              className="text-base sm:text-lg md:text-xl text-gray-600 mb-3 sm:mb-4 leading-relaxed max-w-3xl mx-auto px-4"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Locksy is a secure, offline password manager that keeps your credentials safe with 
              military-grade encryption. No cloud, no backend, no tracking — just pure security.
            </p>
            
            <p 
              className="text-sm sm:text-base md:text-lg text-gray-500 mb-6 sm:mb-10 px-4"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              Store unlimited passwords locally. Access them instantly. Stay in complete control.
            </p>
            
            <div 
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <button
                onClick={() => router.push("/setup")}
                className="group px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-base sm:text-lg rounded-xl font-semibold transition-all shadow-2xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105 flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                Create Your Vault
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-white hover:bg-gray-50 text-gray-700 text-base sm:text-lg rounded-xl font-semibold transition-all border-2 border-gray-200 hover:border-gray-300 w-full sm:w-auto"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>

        {/* Security Badge Section */}
        <section className="w-full py-12 sm:py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-indigo-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row justify-between items-stretch gap-6 sm:gap-8">
              <div 
                className="flex-1 bg-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-gray-100 flex flex-col items-center text-center"
                data-aos="zoom-in-up"
                data-aos-delay="0"
              >
                <div className="p-3 bg-indigo-50 rounded-full mb-4">
                  <Globe className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg sm:text-xl mb-1">100% Offline</h3>
                <p className="text-gray-500 text-sm sm:text-base">No internet needed</p>
              </div>

              <div 
                className="flex-1 bg-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-gray-100 flex flex-col items-center text-center"
                data-aos="zoom-in-up"
                data-aos-delay="100"
              >
                <div className="p-3 bg-indigo-50 rounded-full mb-4">
                  <Lock className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg sm:text-xl mb-1">AES-256 Encrypted</h3>
                <p className="text-gray-500 text-sm sm:text-base">Military-grade security</p>
              </div>

              <div 
                className="flex-1 bg-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-gray-100 flex flex-col items-center text-center"
                data-aos="zoom-in-up"
                data-aos-delay="200"
              >
                <div className="p-3 bg-indigo-50 rounded-full mb-4">
                  <Shield className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg sm:text-xl mb-1">Zero Data Shared</h3>
                <p className="text-gray-500 text-sm sm:text-base">100% private</p>
              </div>
            </div>
          </div>
        </section>
      </section>

      {/* Features Grid */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-16" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
              Powerful Features
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Everything you need to manage passwords securely, privately, and efficiently
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  className="group relative bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-gray-200 hover:-translate-y-1"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-white rounded-xl sm:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className="relative">
                    <div className={`w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br ${feature.color} rounded-lg sm:rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                      <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                    </div>
                    
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">
                      {feature.title}
                    </h3>
                    
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Additional Features Row */}
          <div className="mt-8 sm:mt-12 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
            {[
              { icon: Key, title: "Password Generator", sub: "Secure random passwords", color: "from-indigo-100 to-purple-100", text: "text-indigo-600" },
              { icon: Eye, title: "Quick Search", sub: "Find credentials fast", color: "from-violet-100 to-fuchsia-100", text: "text-violet-600" },
              { icon: Smartphone, title: "Mobile Ready", sub: "Works on all devices", color: "from-emerald-100 to-teal-100", text: "text-emerald-600" },
              // { icon: Monitor, title: "Dark Mode", sub: "Easy on your eyes", color: "from-rose-100 to-pink-100", text: "text-rose-600" }
            ].map((item, i) => (
              <div 
                key={i} 
                data-aos="zoom-in" 
                data-aos-delay={i * 50}
                className="text-center p-4 sm:p-6 bg-white rounded-lg sm:rounded-xl border border-gray-100 hover:border-indigo-200 transition-all hover:shadow-lg"
              >
                <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br ${item.color} rounded-lg flex items-center justify-center mx-auto mb-2 sm:mb-3`}>
                  <item.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${item.text}`} />
                </div>
                <div className="font-semibold text-gray-900 mb-1 text-xs sm:text-sm md:text-base">{item.title}</div>
                <div className="text-xs sm:text-sm text-gray-500">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-12 sm:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-16" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
              How It Works
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Get started in minutes. No complex setup, no accounts, just pure security.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative" data-aos="fade-right" data-aos-delay={index * 150}>
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-indigo-200 to-transparent -translate-x-1/2 z-0"></div>
                  )}
                  
                  <div className="relative bg-gradient-to-br from-slate-50 to-white rounded-xl sm:rounded-2xl p-6 sm:p-8 border-2 border-gray-100 hover:border-indigo-200 transition-all hover:shadow-xl">
                    <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                      <div className="text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-br from-indigo-600 to-purple-600 bg-clip-text text-transparent opacity-20">
                        {step.number}
                      </div>
                      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30 flex-shrink-0">
                        <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                      </div>
                    </div>
                    
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">
                      {step.title}
                    </h3>
                    
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-8 sm:mt-12 px-4" data-aos="zoom-in">
            <button
              onClick={() => router.push("/setup")}
              className="group px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-base sm:text-lg rounded-xl font-semibold transition-all shadow-2xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105 inline-flex items-center gap-2 sm:gap-3 w-full sm:w-auto justify-center"
            >
              <Shield className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="hidden sm:inline">Create Master Password Now</span>
              <span className="sm:hidden">Create Master Password</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="text-xs sm:text-sm text-gray-500 mt-3 sm:mt-4">
              Takes less than 30 seconds • No email required • 100% free
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 bg-gradient-to-br from-gray-900 via-indigo-900 to-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 px-4">
            Ready to Secure Your Passwords?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-indigo-100 mb-6 sm:mb-10 max-w-2xl mx-auto px-4">
            Join thousands who trust Locksy for their password management. 
            Get started in less than a minute — no credit card, no email, no commitments.
          </p>
          
          <button
            onClick={() => router.push("/setup")}
            className="group px-8 sm:px-12 py-4 sm:py-5 bg-white hover:bg-gray-100 text-gray-900 text-base sm:text-lg rounded-xl font-bold transition-all shadow-2xl hover:shadow-white/25 hover:scale-105 inline-flex items-center gap-2 sm:gap-3 w-full sm:w-auto justify-center mx-auto"
          >
            <Key className="w-5 h-5 sm:w-6 sm:h-6" />
            Create Your Vault Free
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 mt-6 sm:mt-10 text-xs sm:text-sm text-indigo-200 px-4">
            {["No registration", "100% offline", "Open source", "Forever free"].map((txt, i) => (
              <div key={i} className="flex items-center gap-1.5 sm:gap-2" data-aos="fade-up" data-aos-delay={i * 100}>
                <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>{txt}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-12 px-4 sm:px-6 bg-gray-900 text-gray-400 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="p-1.5 sm:p-2 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg shadow-lg shadow-indigo-500/25">
                <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <span className="text-lg sm:text-xl font-bold text-white">Locksy</span>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-xs sm:text-sm">
                Locksy v1.0 • All data stored locally and encrypted
              </p>
              <p className="text-xs mt-1 text-gray-500">
                No backend required • Built with Next.js & Web Crypto API
              </p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}