'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Star, MapPin, CheckCircle, Shield, Award, Users, Info } from 'lucide-react'
import { testimonials, clientSatisfactionMetrics } from '@/lib/data'
import { NeuronsBackground } from '../NeuronsBackground'

export function TestimonialsSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Auto-scroll functionality
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length)
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        nextSlide()
      } else if (event.key === 'ArrowLeft') {
        prevSlide()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const getVerificationIcon = (verified: string) => {
    if (verified.includes('Google')) return <CheckCircle className="w-4 h-4 text-blue-500" />
    if (verified.includes('LinkedIn')) return <Users className="w-4 h-4 text-blue-600" />
    if (verified.includes('Business')) return <Shield className="w-4 h-4 text-green-500" />
    if (verified.includes('Enterprise')) return <Award className="w-4 h-4 text-purple-500" />
    return <CheckCircle className="w-4 h-4 text-blue-500" />
  }

  return (
    <section id="testimonials" className="section-padding bg-background relative overflow-hidden">
      <NeuronsBackground className="absolute inset-0 z-0" />
      <div className="container mx-auto container-padding relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-section-title gradient-text mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto mb-8">
            Real feedback from real projects. Our clients share their experience working with us on transformative solutions.
          </p>
          
          {/* Privacy Disclaimer */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-2 text-sm text-foreground/60 bg-accent/10 rounded-lg p-4 border border-border/50">
              <Info className="w-4 h-4 text-primary flex-shrink-0" />
              <p className="text-center">
                <span className="font-medium text-foreground/80">Client Privacy:</span> Names and details are anonymized to protect confidentiality while maintaining authentic feedback.
              </p>
            </div>
          </div>
          
          {/* Client Satisfaction Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
            <div className="text-center p-4 card hover:shadow-lg transition-shadow">
              <div className="text-3xl font-bold gradient-text mb-1">
                {clientSatisfactionMetrics.overallSatisfaction}/5
              </div>
              <div className="text-sm text-foreground/60">Average Rating</div>
            </div>
            <div className="text-center p-4 card hover:shadow-lg transition-shadow">
              <div className="text-3xl font-bold gradient-text mb-1">
                {clientSatisfactionMetrics.projectDeliveryRate}
              </div>
              <div className="text-sm text-foreground/60">Project Success</div>
            </div>
            <div className="text-center p-4 card hover:shadow-lg transition-shadow">
              <div className="text-3xl font-bold gradient-text mb-1">
                54+
              </div>
              <div className="text-sm text-foreground/60">Happy Clients</div>
            </div>
            <div className="text-center p-4 card hover:shadow-lg transition-shadow">
              <div className="text-3xl font-bold gradient-text mb-1">
                {clientSatisfactionMetrics.onTimeDeliveryRate}
              </div>
              <div className="text-sm text-foreground/60">On-Time Delivery</div>
            </div>
          </div>
        </div>

        {/* Testimonials Slider */}
        <div
          className="relative max-w-5xl mx-auto"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="overflow-hidden rounded-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={testimonial.id} className="w-full flex-shrink-0">
                  <div className="card p-8 mx-4 border-t-4 border-primary hover:shadow-xl transition-all duration-300">
                    {/* Testimonial Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center space-x-4">
                        <div className="relative w-16 h-16">
                          <Image
                            src={testimonial.avatar}
                            alt={`${testimonial.name} - Client Testimonial`}
                            width={64}
                            height={64}
                            className="rounded-full object-cover border-2 border-primary/20 glow"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(testimonial.name)}&background=random&size=150`;
                            }}
                          />
                          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                            {getVerificationIcon(testimonial.verified)}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-xl font-bold text-foreground">
                            {testimonial.name}
                          </h4>
                          <p className="text-primary font-medium">
                            {testimonial.position}
                          </p>
                          <p className="text-foreground/70 text-sm">
                            {testimonial.company}
                          </p>
                          <div className="flex items-center text-foreground/60 text-sm mt-1">
                            <MapPin className="w-3 h-3 mr-1" />
                            {testimonial.location}
                          </div>
                        </div>
                      </div>
                      
                      {/* Verification Badge */}
                      <div className="flex items-center space-x-2 bg-accent/10 px-3 py-1 rounded-full border border-border/50">
                        {getVerificationIcon(testimonial.verified)}
                        <span className="text-xs font-medium text-foreground/80">
                          {testimonial.verified}
                        </span>
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < testimonial.rating
                              ? 'text-yellow-400 fill-current'
                              : 'text-border'
                          }`}
                        />
                      ))}
                      <span className="ml-2 text-sm text-foreground/60">
                        {testimonial.rating}.0/5
                      </span>
                    </div>

                    {/* Testimonial Content */}
                    <blockquote className="text-foreground/80 text-lg leading-relaxed mb-6 italic">
                      "{testimonial.content}"
                    </blockquote>

                    {/* Project Metrics */}
                    <div className="flex items-center justify-between pt-4 border-t border-border/50">
                      <div className="flex space-x-6">
                        {Object.entries(testimonial.metrics).map(([key, value]) => (
                          <div key={key} className="text-center">
                            <div className="text-lg font-bold text-primary">
                              {value}
                            </div>
                            <div className="text-xs text-foreground/60 capitalize">
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-foreground/60">
                          Project Duration
                        </div>
                        <div className="text-sm font-medium text-foreground">
                          {testimonial.projectDuration}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 card p-3 hover:shadow-lg transition-all duration-200 border border-border"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-foreground/70" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 card p-3 hover:shadow-lg transition-all duration-200 border border-border"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-foreground/70" />
          </button>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center space-x-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentSlide
                  ? 'bg-primary scale-110'
                  : 'bg-border hover:bg-primary/50'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        {/* Navigation Hint */}
        <div className="text-center mt-6">
          <p className="text-sm text-foreground/50">
            Use arrow keys to navigate • Auto-scrolls every 5 seconds • Hover to pause
          </p>
        </div>
      </div>
    </section>
  )
} 