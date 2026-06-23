import React, { useState } from 'react';
import { 
  Zap, Award, TrendingUp, Users, Calendar, MessageSquare, ShieldCheck, 
  HelpCircle, ChevronRight, Mail, Phone, MapPin, CheckCircle2, ArrowRight
} from 'lucide-react';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const features = [
    { icon: <Zap className="text-brand-electric w-6 h-6" />, title: "AI-Powered Fitness Engine", desc: "Instantly generates custom workout programs, set adjustments, and adaptive schedules tailored to your muscle capacity." },
    { icon: <Award className="text-brand-electric w-6 h-6" />, title: "Smart Nutrition Sync", desc: "Get macro targets and structured meal plans (Indian Veg/Non-Veg, Vegan) designed to speed up muscle hypertrophy or fat loss." },
    { icon: <Users className="text-brand-electric w-6 h-6" />, title: "Premium Live Training", desc: "Attend daily high-intensity coaching workshops led by professional trainers with real-time class attendance logs." },
    { icon: <MessageSquare className="text-brand-electric w-6 h-6" />, title: "Dedicated Human Mentors", desc: "Book consultation calls, text privately, and get weekly reports reviewed by your professional accountability coach." }
  ];

  const pricingPlans = [
    {
      name: "FREE TRIAL",
      price: "₹0",
      duration: "30 Days",
      desc: "Experience the ultimate power of AI coaching and community accountability.",
      features: [
        "AI Fitness Assessment",
        "Basic Workout Plan",
        "Basic Diet Plan",
        "Community Access",
        "Progress Tracking logs"
      ],
      buttonText: "Start 30-Day Free Trial",
      accent: false
    },
    {
      name: "PRO PLAN",
      price: "₹499",
      duration: "month",
      desc: "Unlock intelligent daily habit monitoring and unlimited workout generation.",
      features: [
        "Everything in Free Trial",
        "Unlimited Workouts generator",
        "AI Fitness Coach Assistant",
        "Diet Plans customization",
        "Weekly Live Training Sessions",
        "Community Challenges"
      ],
      buttonText: "Get Pro Access",
      accent: false
    },
    {
      name: "ELITE PLAN",
      price: "₹999",
      duration: "month",
      desc: "Advanced nutrition analytics, premium support, and weekly live group classes.",
      features: [
        "Everything in Pro Plan",
        "Personalized Workout Plans",
        "Personalized Diet Programs",
        "Weekly Live Coaching reviews",
        "Advanced Analytics graphs",
        "Priority Support channels"
      ],
      buttonText: "Join Elite Tier",
      accent: true
    },
    {
      name: "TRANSFORMATION PLAN",
      price: "₹2499",
      duration: "6 Months",
      desc: "Our gold standard program connecting you with a human mentor and direct accountability calls.",
      features: [
        "Everything in Elite Plan",
        "Dedicated Human Mentor",
        "Weekly Progress Reviews",
        "Accountability Phone Calls",
        "Direct WhatsApp Support",
        "6-Month Transformation Roadmap",
        "Custom Nutrition Planning"
      ],
      buttonText: "Begin Transformation",
      accent: false
    }
  ];

  const trainers = [
    { name: "Coach Vikram", role: "Strength & Conditioning Specialist", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=vikram", tagline: "Former competitive powerlifter. Hypertrophy expert." },
    { name: "Coach Rohan", role: "HIIT & Fat Loss Head", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=rohan", tagline: "Calisthenics specialist. 8+ years transforming body structures." },
    { name: "Anjali Gupta", role: "Yoga & Nutrition Consultant", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=anjali", tagline: "Calorie manipulation, fasting cycles, and alignment expert." }
  ];

  const faqs = [
    { q: "Is Transform X a local gym website?", a: "No, Transform X is a digital-first global subscription platform combining artificial intelligence coaching with human mentorship, active community feeds, and live trainer-led video sessions." },
    { q: "How does the AI workout generator calculate targets?", a: "Our AI model analyzes your age, gender, height, current weight, target body fat percentage, and fitness levels to produce a exact calorie deficit/surplus roadmap and muscle volume schedule." },
    { q: "How do I join the live exercise sessions?", a: "All live classes are streamed directly inside our dashboard using secure Jitsi Meet integrations. You can join with one-click from your mobile phone or laptop browser." },
    { q: "Can I swap between Veg and Non-Veg diets?", a: "Yes, you can edit your macro parameters at any time. The AI planner will instantaneously compile a new Indian vegetarian, vegan, or standard protein structure map for you." }
  ];

  return (
    <div className="min-h-screen bg-brand-dark">
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 w-full z-50 glass">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-brand-blue p-2 rounded-lg glow-blue">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="font-extrabold text-2xl tracking-wider text-white">TRANSFORM X</span>
          </div>
          
          <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-brand-blue transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-brand-blue transition-colors">How It Works</a>
            <a href="#pricing" className="hover:text-brand-blue transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-brand-blue transition-colors">FAQ</a>
            <a href="#contact" className="hover:text-brand-blue transition-colors">Contact</a>
          </nav>
          
          <div className="flex gap-4">
            <button 
              onClick={() => onNavigate('auth')} 
              className="px-5 py-2.5 rounded-lg border border-slate-700 hover:border-brand-blue text-sm font-semibold transition-all"
            >
              Sign In
            </button>
            <button 
              onClick={() => onNavigate('auth')} 
              className="hidden sm:inline-block px-5 py-2.5 bg-brand-blue hover:bg-blue-600 rounded-lg text-sm font-semibold shadow-lg shadow-brand-blue/30 transition-all"
            >
              Start Free Trial
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-44 pb-28 px-6 text-center max-w-5xl mx-auto">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-brand-blue/10 blur-[100px] pointer-events-none"></div>
        <div className="absolute top-1/3 left-1/3 w-72 h-72 rounded-full bg-brand-electric/15 blur-[120px] pointer-events-none"></div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-brand-blue/30 bg-brand-blue/5 text-brand-electric text-xs font-semibold uppercase tracking-wider mb-8">
          <Zap className="w-3.5 h-3.5 animate-pulse" /> AI + Human Coached Transformation Ecosystem
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight tracking-tight mb-6">
          Transform Your Body.<br />
          <span className="bg-gradient-to-r from-brand-blue via-brand-electric to-white bg-clip-text text-transparent">
            Transform Your Life.
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-brand-textGray max-w-3xl mx-auto leading-relaxed mb-10">
          AI-powered fitness coaching, personalized nutrition, live classes, accountability systems, and dedicated mentorship. Real progress starts here.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <button 
            onClick={() => onNavigate('auth')} 
            className="w-full sm:w-auto px-8 py-4 bg-brand-blue hover:bg-blue-600 rounded-xl text-base font-bold shadow-lg shadow-brand-blue/30 flex items-center justify-center gap-2 group transition-all"
          >
            Start 30-Day Free Trial
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <a 
            href="#contact" 
            className="w-full sm:w-auto px-8 py-4 border border-slate-700 hover:border-slate-500 rounded-xl text-base font-semibold transition-all"
          >
            Book Free Consultation
          </a>
        </div>
      </section>

      {/* Features Grid Section */}
      <section id="features" className="py-24 max-w-7xl mx-auto px-6 border-t border-brand-border">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Engineered for Massive Results</h2>
          <p className="text-brand-textGray">Everything you need to break through plateau levels, tracked in real-time under premium supervision.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => (
            <div key={idx} className="glass-card p-6 rounded-2xl flex flex-col items-start text-left">
              <div className="p-3 bg-brand-blue/15 rounded-xl border border-brand-blue/20 mb-5">
                {feat.icon}
              </div>
              <h3 className="text-lg font-bold mb-3 text-white">{feat.title}</h3>
              <p className="text-sm text-brand-textGray leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Showcase */}
      <section className="py-20 bg-brand-gray/30 border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Real Client Success Stories</h2>
            <p className="text-brand-textGray">See how our community members changed their health parameters forever.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass p-8 rounded-2xl flex flex-col md:flex-row gap-6 items-center">
              <img 
                src="https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=300&auto=format&fit=crop&q=80" 
                alt="Before After Client" 
                className="w-32 h-32 md:w-40 md:h-40 rounded-xl object-cover border border-slate-700" 
              />
              <div>
                <p className="text-slate-300 italic mb-4">
                  "I was struggling with gym anxiety and diet consistency. The custom Indian diet map gave me macros I could prepare at home. Down 11kg and absolute power levels increase!"
                </p>
                <h4 className="font-bold text-white">Rahul Deshmukh</h4>
                <p className="text-xs text-brand-electric">Elite Member | -11 kg in 90 Days</p>
              </div>
            </div>

            <div className="glass p-8 rounded-2xl flex flex-col md:flex-row gap-6 items-center">
              <img 
                src="https://images.unsplash.com/photo-1518622358385-8ea7d0794bf6?w=300&auto=format&fit=crop&q=80" 
                alt="Before After Client" 
                className="w-32 h-32 md:w-40 md:h-40 rounded-xl object-cover border border-slate-700" 
              />
              <div>
                <p className="text-slate-300 italic mb-4">
                  "Having a direct WhatsApp mentor to review my meal uploads kept me accountable. Transform X is not a gym site, it's a complete mindset shifts roadmap."
                </p>
                <h4 className="font-bold text-white">Priyal Sen</h4>
                <p className="text-xs text-brand-electric">Transformation Plan | -8.5 kg & Muscle Toning</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trainer Showcase */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Meet Your Coaches & Mentors</h2>
          <p className="text-brand-textGray">World-class experts supervising your fitness journeys daily.</p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((t, idx) => (
            <div key={idx} className="glass p-6 rounded-2xl text-center flex flex-col items-center">
              <img src={t.avatar} alt={t.name} className="w-24 h-24 rounded-full border-2 border-brand-blue/30 mb-4 bg-brand-gray" />
              <h3 className="text-xl font-bold text-white">{t.name}</h3>
              <p className="text-xs text-brand-electric font-medium mb-3">{t.role}</p>
              <p className="text-sm text-brand-textGray italic">"{t.tagline}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Module */}
      <section id="pricing" className="py-24 bg-brand-gray/20 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Simple, Transparent Pricing</h2>
            <p className="text-brand-textGray">Select a plan matching your commitment level. Upgrade or cancel anytime.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pricingPlans.map((plan, idx) => (
              <div 
                key={idx} 
                className={`relative rounded-2xl p-6 flex flex-col justify-between ${
                  plan.accent 
                    ? 'bg-gradient-to-b from-[#0F1E40] to-brand-gray border border-brand-blue/50 glow-blue' 
                    : 'glass-card'
                }`}
              >
                {plan.accent && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-brand-blue text-[10px] font-bold text-white uppercase tracking-wider">
                    Most Popular
                  </span>
                )}
                
                <div>
                  <h3 className="text-xs font-bold text-brand-electric uppercase tracking-wider mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-3xl md:text-4xl font-extrabold text-white">{plan.price}</span>
                    <span className="text-xs text-brand-textGray">/ {plan.duration}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-6">{plan.desc}</p>
                  
                  <hr className="border-slate-800 my-4" />
                  
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-brand-electric shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <button 
                  onClick={() => onNavigate('auth')} 
                  className={`w-full py-3.5 rounded-xl text-xs font-bold transition-all ${
                    plan.accent 
                      ? 'bg-brand-blue hover:bg-blue-600 text-white shadow-lg shadow-brand-blue/20' 
                      : 'bg-brand-gray border border-slate-700 hover:border-slate-500 text-white'
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="py-24 max-w-4xl mx-auto px-6 border-t border-brand-border">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-white mb-4">Frequently Asked Questions</h2>
          <p className="text-brand-textGray">Got queries? We have answers.</p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="glass rounded-xl overflow-hidden border border-slate-800 transition-all">
              <button 
                onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                className="w-full p-6 text-left flex justify-between items-center gap-4 font-bold text-white hover:bg-slate-800/20"
              >
                <span>{faq.q}</span>
                <HelpCircle className={`w-5 h-5 text-brand-blue transition-transform duration-200 ${faqOpen === idx ? 'rotate-180' : ''}`} />
              </button>
              {faqOpen === idx && (
                <div className="px-6 pb-6 text-sm text-brand-textGray leading-relaxed border-t border-slate-800/40 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 border-t border-brand-border">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Start Your Journey Today</h2>
            <p className="text-brand-textGray mb-8">
              Book a custom free consulting call with our transformation team or try the app risk-free.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-brand-blue/15 p-3 rounded-lg border border-brand-blue/20">
                  <Mail className="w-5 h-5 text-brand-electric" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-400">Email us</h4>
                  <p className="text-sm font-bold text-white">support@transformx.fit</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="bg-brand-blue/15 p-3 rounded-lg border border-brand-blue/20">
                  <Phone className="w-5 h-5 text-brand-electric" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-400">Call Support</h4>
                  <p className="text-sm font-bold text-white">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-brand-blue/15 p-3 rounded-lg border border-brand-blue/20">
                  <MapPin className="w-5 h-5 text-brand-electric" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-400">Headquarters</h4>
                  <p className="text-sm font-bold text-white">Indiranagar, Bangalore, India</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="glass p-8 rounded-2xl border border-slate-800">
            <h3 className="text-xl font-bold mb-6">Request Callback Consultation</h3>
            
            <form onSubmit={(e) => { e.preventDefault(); alert("Consultation Booked! Our fitness head will contact you shortly."); }} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">Full Name</label>
                <input type="text" placeholder="John Doe" required className="w-full p-3.5 rounded-xl glass-input text-sm" />
              </div>
              
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">Phone Number</label>
                <input type="tel" placeholder="+91 XXXXX XXXXX" required className="w-full p-3.5 rounded-xl glass-input text-sm" />
              </div>
              
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">Primary Target Goal</label>
                <select className="w-full p-3.5 rounded-xl glass-input text-sm">
                  <option value="fat_loss">Fat Loss & Leaning</option>
                  <option value="muscle_gain">Muscle Building & Bulk</option>
                  <option value="strength">Strength & Lift Capacity</option>
                  <option value="mobility">Yoga & Joint Mobility</option>
                </select>
              </div>
              
              <button type="submit" className="w-full py-4 bg-brand-blue hover:bg-blue-600 rounded-xl font-bold text-sm shadow-lg shadow-brand-blue/20 transition-all">
                Schedule My Free Call
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-900 text-center text-xs text-slate-500">
        <p>© 2026 TRANSFORM X Ecosystem. All rights reserved. Built for modern high-performance living.</p>
      </footer>
    </div>
  );
}
