'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
  Brain,
  BarChart3,
  FileText,
  TrendingUp,
  Shield,
  Globe,
  Users,
  Zap,
  Database,
  Server,
  Cloud
} from 'lucide-react'
import { NeuronsBackground } from '../NeuronsBackground'

const services = [
  {
    category: 'AI & ML Services',
    items: [
      {
        icon: Brain,
        title: 'Machine Learning Systems',
        description: 'End-to-end ML model development, evaluation, and deployment for production decision systems.',
        technologies: ['Python', 'Scikit-learn', 'PyTorch', 'Model Evaluation'],
        color: 'from-blue-500 to-cyan-500'
      },
      {
        icon: BarChart3,
        title: 'Predictive Analytics',
        description: 'Forecasting, risk modeling, and decision support for operations, finance, and growth teams.',
        technologies: ['Time Series', 'Forecasting', 'Anomaly Detection', 'Analytics'],
        color: 'from-purple-500 to-pink-500'
      },
      {
        icon: FileText,
        title: 'NLP & LLM Solutions',
        description: 'Text intelligence, retrieval, and LLM fine-tuning for automation and knowledge workflows.',
        technologies: ['Transformers', 'Embeddings', 'Retrieval', 'LLM Fine-tuning'],
        color: 'from-green-500 to-emerald-500'
      },
      {
        icon: Shield,
        title: 'Responsible AI & Monitoring',
        description: 'Model monitoring, drift detection, and governance for reliable AI in production.',
        technologies: ['MLflow', 'Monitoring', 'Drift Detection', 'Governance'],
        color: 'from-teal-500 to-blue-500'
      }
    ]
  },
  {
    category: 'Data & MLOps',
    items: [
      {
        icon: Database,
        title: 'Data Engineering & Pipelines',
        description: 'ETL/ELT pipelines, feature engineering, and data quality for ML workloads.',
        technologies: ['ETL', 'Airflow', 'Feature Engineering', 'Data Quality'],
        color: 'from-emerald-500 to-teal-500'
      },
      {
        icon: Server,
        title: 'Model Serving & APIs',
        description: 'Scalable inference services, API gateways, and low-latency model delivery.',
        technologies: ['FastAPI', 'Model Serving', 'Inference', 'APIs'],
        color: 'from-blue-500 to-indigo-500'
      },
      {
        icon: Cloud,
        title: 'MLOps & Deployment',
        description: 'CI/CD for ML, containerization, and cloud deployment for production-grade AI.',
        technologies: ['Docker', 'Kubernetes', 'CI/CD', 'Cloud'],
        color: 'from-red-500 to-pink-500'
      },
      {
        icon: TrendingUp,
        title: 'Decision Systems',
        description: 'Operational decision systems with optimization, scoring, and explainability.',
        technologies: ['Optimization', 'Scoring Models', 'Explainability', 'Dashboards'],
        color: 'from-cyan-500 to-blue-500'
      }
    ]
  },
  {
    category: 'Applied AI Solutions',
    items: [
      {
        icon: BarChart3,
        title: 'Business Intelligence',
        description: 'Analytics, forecasting, and KPI modeling to drive measurable business outcomes.',
        technologies: ['Analytics', 'Forecasting', 'KPI Modeling', 'Visualization'],
        color: 'from-violet-500 to-purple-500'
      },
      {
        icon: Cloud,
        title: 'Cloud AI Infrastructure',
        description: 'Production AI infrastructure with secure data storage, scalable compute, and monitoring.',
        technologies: ['AWS', 'Docker', 'Kubernetes', 'Monitoring'],
        color: 'from-sky-500 to-blue-500'
      },
      {
        icon: Server,
        title: 'AI Automation',
        description: 'Workflow automation using ML models, event-driven triggers, and intelligent orchestration.',
        technologies: ['Automation', 'Event Processing', 'APIs', 'Integration'],
        color: 'from-green-500 to-teal-500'
      },
      {
        icon: Shield,
        title: 'Model Risk & Compliance',
        description: 'Model validation, audit readiness, and governance for regulated environments.',
        technologies: ['Validation', 'Audit Trails', 'Governance', 'Compliance'],
        color: 'from-pink-500 to-rose-500'
      }
    ]
  }
]

const stats = [
  { icon: Users, value: '22+', label: 'Happy Clients' },
  { icon: Zap, value: '50+', label: 'Projects Delivered' },
  { icon: Globe, value: '20+', label: 'Countries Served' },
  { icon: TrendingUp, value: '5/5', label: 'Client Satisfaction' }
]

export function ServicesSection() {
  return (
    <section id="services" className="section-padding relative overflow-hidden">
      <NeuronsBackground className="absolute inset-0 z-0" />
      <div className="container mx-auto container-padding relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-section-title gradient-text mb-4">
            Professional Services
          </h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
            AI-first services focused on modeling, deployment, and intelligent automation.
            From data pipelines to production inference, I deliver end-to-end ML solutions.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="text-center p-6 card hover:shadow-lg transition-shadow">
                <Icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-2xl font-bold gradient-text mb-1">{stat.value}</div>
                <div className="text-sm text-foreground/60">{stat.label}</div>
              </div>
            )
          })}
        </div>

        {/* Services Categories */}
        <div className="space-y-16">
          {services.map((category, categoryIndex) => (
            <div key={category.category}>
              <h3 className="text-2xl font-bold text-center mb-8 text-foreground">
                {category.category}
              </h3>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.items.map((service, index) => {
                  const Icon = service.icon
                  return (
                    <div
                      key={service.title}
                      className="group card hover:shadow-xl transition-all duration-300 overflow-hidden hover:scale-[1.01]"
                    >
                      <div className="p-6">
                        {/* Icon and Title */}
                        <div className="flex items-start space-x-4 mb-4">
                          <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${service.color} flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                              {service.title}
                            </h4>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-foreground/70 text-sm mb-4 leading-relaxed">
                          {service.description}
                        </p>

                        {/* Technologies */}
                        <div className="flex flex-wrap gap-2">
                          {service.technologies.map((tech, techIndex) => (
                            <span
                              key={techIndex}
                              className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium group-hover:bg-primary/20 transition-colors duration-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Hover Effect */}
                      <div className={`h-1 bg-gradient-to-r ${service.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 card p-8 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
          <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
          <p className="text-foreground/70 mb-6 max-w-2xl mx-auto">
            Let's discuss your AI/ML goals and define the right data, model, and deployment strategy.
          </p>
          <button
            onClick={() => {
              const element = document.querySelector('#contact')
              element?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="bg-gradient-to-r from-primary to-accent text-primary-foreground py-3 px-8 rounded-lg font-medium hover:shadow-lg transition-all duration-300 inline-flex items-center space-x-2"
          >
            <span>Get Free Consultation</span>
            <Users className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
} 