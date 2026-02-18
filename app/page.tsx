'use client'

import Link from 'next/link'
import { Phone, Bot, Calendar, Shield, BarChart3, Globe, ArrowRight, Star, Check, Play, MessageCircle, Zap, Users, Clock, TrendingUp, Mic, Headphones, PhoneIncoming, PhoneOutgoing, Mail, CheckCircle, ChevronRight, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Home() {
  const [demoType, setDemoType] = useState('realestate')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  const demoConversations = {
    realestate: {
      agent: "Paul",
      company: "Premier Properties",
      messages: [
        { from: 'agent', text: "Hey there! This is Paul from Premier Properties — how're you doing today?" },
        { from: 'user', text: "Hi, I'm interested in viewing a property in London" },
        { from: 'agent', text: "That's great! I can help you schedule a viewing. What's your budget range?" },
        { from: 'user', text: "Around £400-500k, ideally 2 bedrooms" },
        { from: 'agent', text: "Perfect! I've found 3 properties in that range. Would you like me to book viewings for this Saturday?" },
      ]
    },
    restaurant: {
      agent: "Laura",
      company: "The Gourmet Table",
      messages: [
        { from: 'agent', text: "Good evening! You've reached The Gourmet Table, this is Laura. How can I help?" },
        { from: 'user', text: "I'd like to book a table for 2 please" },
        { from: 'agent', text: "Wonderful! What date were you thinking?" },
        { from: 'user', text: "This Saturday at 7:30pm" },
        { from: 'agent', text: "Got it! Table for 2 on Saturday at 7:30pm. Any special occasions I should know about?" },
      ]
    },
    healthcare: {
      agent: "Jessica",
      company: "Harmony Wellness",
      messages: [
        { from: 'agent', text: "Good morning, this is Jessica from Harmony Wellness. How can I assist you today?" },
        { from: 'user', text: "I need to book an appointment with Dr. Smith" },
        { from: 'agent', text: "Of course! Let me check Dr. Smith's availability. Do you prefer morning or afternoon?" },
        { from: 'user', text: "Morning would be better, ideally next week" },
        { from: 'agent', text: "I've got Tuesday at 10am available. Does that work for you?" },
      ]
    }
  }

  const currentDemo = demoConversations[demoType as keyof typeof demoConversations]

  return (
    <main className="min-h-screen bg-[#0A0A0F] text-white overflow-x-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-violet-500/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/5 rounded-full blur-[150px]" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0F]/80 backdrop-blur-2xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-purple-500 rounded-xl blur-md opacity-50" />
                <div className="relative w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Phone className="h-5 w-5 text-white" />
                </div>
              </div>
              <span className="ml-3 text-lg font-semibold text-white">VoiceFlow AI</span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-sm text-slate-400 hover:text-white transition-colors">Features</a>
              <a href="#demo" className="text-sm text-slate-400 hover:text-white transition-colors">Demo</a>
              <a href="#pricing" className="text-sm text-slate-400 hover:text-white transition-colors">Pricing</a>
              <a href="#testimonials" className="text-sm text-slate-400 hover:text-white transition-colors">Testimonials</a>
              <Link href="https://voice-ai-uk.vercel.app" className="px-5 py-2.5 bg-white text-black text-sm font-semibold rounded-xl hover:bg-slate-200 transition-all hover:scale-105">
                Dashboard
              </Link>
            </div>

            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2 text-slate-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0A0A0F]/95 backdrop-blur-xl border-b border-white/5">
            <div className="px-4 py-4 space-y-3">
              <a href="#features" className="block py-2 text-slate-300" onClick={() => setMobileMenuOpen(false)}>Features</a>
              <a href="#demo" className="block py-2 text-slate-300" onClick={() => setMobileMenuOpen(false)}>Demo</a>
              <a href="#pricing" className="block py-2 text-slate-300" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
              <Link href="https://voice-ai-uk.vercel.app" className="block w-full py-3 text-center bg-white text-black font-semibold rounded-xl">
                Dashboard
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="relative pt-40 pb-24 px-4 z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm text-slate-300 mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Trusted by 500+ UK businesses
          </div>
          
          {/* Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
            <span className="text-white">Automate Your Phone </span>
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
              Calls with AI
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            The intelligent virtual receptionist that never sleeps. Answer calls 24/7, qualify leads, and book appointments — while you focus on growing your business.
          </p>
          
          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link 
              href="https://voice-ai-uk.vercel.app/dashboard"
              className="group inline-flex items-center justify-center px-8 py-4 bg-white text-black rounded-xl font-semibold text-lg hover:bg-slate-200 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-violet-500/20"
            >
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a 
              href="#demo"
              className="group inline-flex items-center justify-center px-8 py-4 border border-white/20 text-white rounded-xl font-semibold text-lg hover:bg-white/5 transition-all backdrop-blur-sm"
            >
              <Play className="mr-2 h-5 w-5" />
              See It In Action
            </a>
          </div>
          
          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500">
            <span className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-400" /> No credit card required
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-400" /> 14-day free trial
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-400" /> Cancel anytime
            </span>
          </div>
        </div>

        {/* Live Demo Card */}
        <div id="demo" className="mt-20 max-w-lg mx-auto relative scroll-mt-20">
          <div className="absolute -inset-2 bg-gradient-to-r from-violet-500/30 via-purple-500/20 to-fuchsia-500/30 rounded-3xl blur-xl" />
          <div className="relative bg-[#111118] rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
            {/* Demo type selector */}
            <div className="flex border-b border-white/10">
              {[
                { id: 'realestate', label: 'Real Estate', icon: Home },
                { id: 'restaurant', label: 'Restaurant', icon: Globe },
                { id: 'healthcare', label: 'Healthcare', icon: Shield },
              ].map((type) => (
                <button
                  key={type.id}
                  onClick={() => setDemoType(type.id)}
                  className={`flex-1 py-3 text-sm font-medium transition-colors ${
                    demoType === type.id 
                      ? 'bg-white/10 text-white border-b-2 border-violet-500' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
            
            {/* Chat area */}
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs text-slate-500 uppercase tracking-wider">Live Demo</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <Mic className="w-3 h-3" />
                  AI Voice Active
                </div>
              </div>
              
              <div className="space-y-4 min-h-[200px]">
                {currentDemo.messages.map((msg, i) => (
                  <div key={i} className={`flex gap-3 ${msg.from === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ${
                      msg.from === 'agent' 
                        ? 'bg-gradient-to-br from-violet-500 to-purple-600' 
                        : 'bg-slate-700'
                    }`}>
                      {msg.from === 'agent' ? currentDemo.agent[0] : 'You'}
                    </div>
                    <div className={`max-w-[80%] rounded-2xl p-3 text-sm ${
                      msg.from === 'agent' 
                        ? 'bg-white/10 text-slate-200 rounded-tl-none' 
                        : 'bg-white text-black rounded-tr-none'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Call controls */}
              <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-center gap-4">
                <button className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors">
                  <PhoneIncoming className="w-5 h-5 text-white" />
                </button>
                <div className="text-center">
                  <div className="text-sm font-medium text-white">{currentDemo.agent}</div>
                  <div className="text-xs text-slate-500">{currentDemo.company}</div>
                </div>
                <button className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center hover:bg-slate-600 transition-colors">
                  <PhoneOutgoing className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16">
          {[
            { value: '50K+', label: 'Calls Handled', icon: Phone },
            { value: '500hrs', label: 'Time Saved', icon: Clock },
            { value: '99.9%', label: 'Uptime', icon: Zap },
            { value: '500+', label: 'UK Businesses', icon: TrendingUp },
          ].map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="flex items-center justify-center gap-2 mb-1">
                <stat.icon className="w-4 h-4 text-violet-400" />
                <div className="text-3xl font-bold text-white">{stat.value}</div>
              </div>
              <div className="text-sm text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features - Bento Grid */}
      <section id="features" className="py-24 px-4 relative z-10 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-white">Everything you need to </span>
              <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">automate</span>
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">Powerful features designed for UK businesses. Set up in minutes, no coding required.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Large card */}
            <div className="md:col-span-2 bg-gradient-to-br from-[#15151F] to-[#1A1A25] border border-white/10 rounded-3xl p-8 hover:border-violet-500/30 transition-all group">
              <div className="w-14 h-14 bg-gradient-to-br from-violet-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Bot className="w-7 h-7 text-violet-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">AI Voice Agents</h3>
              <p className="text-slate-400">Natural-sounding AI powered by GPT-4. Understands context, handles objections, and sounds indistinguishable from a human.</p>
              <div className="mt-6 flex gap-2 flex-wrap">
                <span className="px-3 py-1 bg-violet-500/10 text-violet-400 text-xs rounded-full">Real-time</span>
                <span className="px-3 py-1 bg-purple-500/10 text-purple-400 text-xs rounded-full">24/7</span>
                <span className="px-3 py-1 bg-pink-500/10 text-pink-400 text-xs rounded-full">Human-like</span>
              </div>
            </div>

            {/* Small card */}
            <div className="bg-gradient-to-br from-[#15151F] to-[#1A1A25] border border-white/10 rounded-3xl p-8 hover:border-purple-500/30 transition-all group">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Calendar className="w-7 h-7 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Smart Scheduling</h3>
              <p className="text-slate-400 text-sm">Auto-books appointments directly into your calendar.</p>
            </div>

            {/* Small card */}
            <div className="bg-gradient-to-br from-[#15151F] to-[#1A1A25] border border-white/10 rounded-3xl p-8 hover:border-green-500/30 transition-all group">
              <div className="w-14 h-14 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-7 h-7 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">UK Phone Numbers</h3>
              <p className="text-slate-400 text-sm">+44 numbers, 24/7 availability.</p>
            </div>

            {/* Large card */}
            <div className="md:col-span-2 bg-gradient-to-br from-[#15151F] to-[#1A1A25] border border-white/10 rounded-3xl p-8 hover:border-cyan-500/30 transition-all group">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <BarChart3 className="w-7 h-7 text-cyan-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Analytics Dashboard</h3>
              <p className="text-slate-400">Track calls, conversions, and revenue. See exactly what your AI is doing.</p>
              <div className="mt-6 h-24 flex items-end gap-2">
                {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95].map((h, i) => (
                  <div key={i} className="flex-1 bg-gradient-to-t from-violet-500/50 to-violet-500/20 rounded-t" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>

            {/* Small card */}
            <div className="bg-gradient-to-br from-[#15151F] to-[#1A1A25] border border-white/10 rounded-3xl p-8 hover:border-orange-500/30 transition-all group">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Globe className="w-7 h-7 text-orange-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Multi-Language</h3>
              <p className="text-slate-400 text-sm">English, Welsh & more.</p>
            </div>

            {/* Full width card */}
            <div className="md:col-span-3 bg-gradient-to-br from-[#15151F] to-[#1A1A25] border border-white/10 rounded-3xl p-8 hover:border-violet-500/30 transition-all group">
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <Headphones className="w-8 h-8 text-violet-400 mx-auto mb-3" />
                  <h4 className="font-medium text-white mb-1">Call Routing</h4>
                  <p className="text-sm text-slate-400">Route calls to humans when needed</p>
                </div>
                <div className="text-center">
                  <Mail className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                  <h4 className="font-medium text-white mb-1">Email Follow-up</h4>
                  <p className="text-sm text-slate-400">Automated email summaries</p>
                </div>
                <div className="text-center">
                  <Users className="w-8 h-8 text-pink-400 mx-auto mb-3" />
                  <h4 className="font-medium text-white mb-1">CRM Integration</h4>
                  <p className="text-sm text-slate-400">Sync with your existing tools</p>
                </div>
                <div className="text-center">
                  <Zap className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
                  <h4 className="font-medium text-white mb-1">Instant Setup</h4>
                  <p className="text-sm text-slate-400">Go live in under 5 minutes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-4 relative z-10 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Loved by UK businesses</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "Our conversion rate increased by 40% after adding VoiceFlow. It handles leads while we sleep!",
                author: "Sarah M.",
                role: "Real Estate Agency, London"
              },
              {
                quote: "Finally, an AI that actually sounds human. Our patients can't tell the difference.",
                author: "Dr. James H.",
                role: "Dental Practice, Manchester"
              },
              {
                quote: "Saved us 20 hours per week on phone inquiries. The booking integration is seamless.",
                author: "Mike T.",
                role: "Restaurant Group, Birmingham"
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-[#111118] border border-white/10 rounded-2xl p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" />
                  ))}
                </div>
                <p className="text-slate-300 mb-4">"{testimonial.quote}"</p>
                <div>
                  <div className="font-medium text-white">{testimonial.author}</div>
                  <div className="text-sm text-slate-500">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-4 relative z-10 scroll-mt-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Simple, transparent pricing</h2>
            <p className="text-slate-400">No hidden fees. No surprises.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Starter */}
            <div className="bg-[#111118] border border-white/10 rounded-3xl p-8 hover:border-white/20 transition-all">
              <h3 className="text-lg font-semibold text-white mb-2">Starter</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-bold text-white">£0</span>
                <span className="text-slate-500">/mo</span>
              </div>
              <p className="text-slate-400 text-sm mb-6">Perfect for testing</p>
              <ul className="space-y-3 text-slate-300 text-sm mb-8">
                {['1 AI Agent', '50 calls/month', 'Community support'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-400" /> {item}
                  </li>
                ))}
              </ul>
              <Link href="https://voice-ai-uk.vercel.app/dashboard" className="block w-full py-3 text-center border border-white/20 text-white rounded-xl hover:bg-white/5 transition-all">
                Get Started
              </Link>
            </div>

            {/* Pro */}
            <div className="bg-gradient-to-b from-[#15151F] to-[#111118] border-2 border-violet-500/30 rounded-3xl p-8 relative transform md:-translate-y-4 shadow-2xl shadow-violet-500/10">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-violet-500 to-purple-500 text-white text-xs font-medium rounded-full">
                Most Popular
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Professional</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-bold text-white">£49</span>
                <span className="text-slate-500">/mo</span>
              </div>
              <p className="text-slate-400 text-sm mb-6">For growing businesses</p>
              <ul className="space-y-3 text-slate-300 text-sm mb-8">
                {['5 AI Agents', '1,000 calls/month', 'UK phone number', 'Analytics dashboard', 'Priority support'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-violet-400" /> {item}
                  </li>
                ))}
              </ul>
              <Link href="https://voice-ai-uk.vercel.app/dashboard" className="block w-full py-3 text-center bg-white text-black rounded-xl font-semibold hover:bg-slate-200 transition-all">
                Start Free Trial
              </Link>
            </div>

            {/* Enterprise */}
            <div className="bg-[#111118] border border-white/10 rounded-3xl p-8 hover:border-white/20 transition-all">
              <h3 className="text-lg font-semibold text-white mb-2">Enterprise</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-bold text-white">£199</span>
                <span className="text-slate-500">/mo</span>
              </div>
              <p className="text-slate-400 text-sm mb-6">For large teams</p>
              <ul className="space-y-3 text-slate-300 text-sm mb-8">
                {['Unlimited agents', 'Unlimited calls', 'Multiple numbers', 'Advanced analytics', 'Dedicated support'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-purple-400" /> {item}
                  </li>
                ))}
              </ul>
              <Link href="https://voice-ai-uk.vercel.app/dashboard" className="block w-full py-3 text-center border border-white/20 text-white rounded-xl hover:bg-white/5 transition-all">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center relative">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 to-purple-500/10 rounded-3xl blur-3xl" />
          <div className="relative bg-[#111118] border border-white/10 rounded-3xl p-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Ready to automate?
            </h2>
            <p className="text-slate-400 text-lg mb-8">
              Join 500+ UK businesses already using VoiceFlow AI.
            </p>
            <Link 
              href="https://voice-ai-uk.vercel.app/dashboard"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-black rounded-xl font-semibold text-lg hover:scale-105 transition-transform"
            >
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-slate-500 text-sm">© 2026 VoiceFlow AI. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}

// Helper component for demo
function HomeIcon(props: any) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  )
}
