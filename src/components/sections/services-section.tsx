'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { 
  Code, 
  Database, 
  Smartphone, 
  ShoppingCart, 
  Globe,
  Brain, 
  BarChart3, 
  Calculator,
  FileText,
  Receipt,
  Building,
  TrendingUp,
  Shield,
  Users,
  Zap,
  Palette,
  Server,
  Cloud
} from 'lucide-react'
import { NeuronsBackground } from '../NeuronsBackground'

const services = [
  {
    category: 'Development Services',
    items: [
      {
        icon: Code,
        title: 'Full Stack Development',
        description: 'Complete web applications using MERN stack, Next.js, and modern frameworks with scalable architecture and responsive design.',
        technologies: ['React', 'Node.js', 'MongoDB', 'Next.js', 'TypeScript'],
        color: 'from-blue-500 to-cyan-500'
      },
      {
        icon: Database,
        title: 'Odoo Development',
        description: 'Custom Odoo modules, ERP implementations, and business process automation with 50+ successful deployments.',
        technologies: ['Odoo', 'Python', 'PostgreSQL', 'XML', 'OWL Framework'],
        color: 'from-purple-500 to-pink-500'
      },
      {
        icon: Smartphone,
        title: 'Mobile App Development',
        description: 'Cross-platform mobile applications using Flutter and React Native with native performance and beautiful UI.',
        technologies: ['Flutter', 'React Native', 'Dart', 'JavaScript', 'Node JS', 'Python'],
        color: 'from-green-500 to-emerald-500'
      },
      {
        icon: ShoppingCart,
        title: 'E-commerce Solutions',
        description: 'Complete online stores with Shopify, WooCommerce, and custom solutions including payment integration.',
        technologies: ['Shopify', 'WooCommerce', 'Stripe', 'PayPal'],
        color: 'from-orange-500 to-red-500'
      },
      {
        icon: Globe,
        title: 'WordPress Development',
        description: 'Custom WordPress themes, plugins, and complete website solutions with SEO optimization.',
        technologies: ['WordPress', 'PHP', 'MySQL', 'JavaScript', 'Hostinger', 'Godadaddy'],
        color: 'from-indigo-500 to-purple-500'
      },
      {
        icon: Brain,
        title: 'AI & Machine Learning',
        description: 'Intelligent applications with predictive analytics, automation, and data-driven insights.',
        technologies: ['Python', 'TensorFlow', 'Pandas', 'Scikit-learn', 'Numpy', 'Keras'],
        color: 'from-teal-500 to-blue-500'
      }
    ]
  },
  {
    category: 'Blockchain & Crypto Services',
    items: [
      {
        icon: FileText,
        title: 'Smart Contract Development',
        description: 'Custom smart contract development for DeFi, NFTs, and decentralized applications with security best practices.',
        technologies: ['Solidity', 'Web3.js', 'Ethereum', 'Polygon', 'Hardhat'],
        color: 'from-emerald-500 to-teal-500'
      },
      {
        icon: Calculator,
        title: 'Blockchain Integration',
        description: 'Seamless integration of blockchain technology with existing systems, enabling decentralized features and crypto payments.',
        technologies: ['Web3', 'Ethers.js', 'MetaMask', 'WalletConnect', 'REST API'],
        color: 'from-blue-500 to-indigo-500'
      },
      {
        icon: Shield,
        title: 'DeFi Development',
        description: 'Development of decentralized finance applications including DEX, lending protocols, yield farming, and staking platforms.',
        technologies: ['Uniswap', 'Compound', 'Aave', 'Chainlink', 'DeFi Protocols'],
        color: 'from-red-500 to-pink-500'
      },
      {
        icon: Receipt,
        title: 'NFT & Tokenization',
        description: 'Complete NFT marketplace development, token creation (ERC-20, ERC-721, ERC-1155), and digital asset tokenization.',
        technologies: ['IPFS', 'OpenSea', 'ERC Standards', 'NFT Marketplaces', 'Metadata'],
        color: 'from-purple-500 to-violet-500'
      },
      {
        icon: TrendingUp,
        title: 'Crypto Trading Bots',
        description: 'Automated trading bots and algorithmic trading solutions for cryptocurrency markets with advanced analytics.',
        technologies: ['Python', 'Trading APIs', 'Technical Analysis', 'Bot Development', 'Automation'],
        color: 'from-amber-500 to-orange-500'
      },
      {
        icon: Building,
        title: 'Web3 Application Development',
        description: 'Full-stack Web3 application development with modern frameworks, wallet integration, and decentralized storage.',
        technologies: ['React', 'Next.js', 'Web3.js', 'IPFS', 'The Graph'],
        color: 'from-cyan-500 to-blue-500'
      }
    ]
  },
  {
    category: 'Technical Services',
    items: [
      {
        icon: BarChart3,
        title: 'Data Science & Analytics',
        description: 'Transform your data into actionable insights with advanced analytics, visualization, and reporting solutions.',
        technologies: ['Python', 'Pandas', 'Matplotlib', 'Power BI'],
        color: 'from-violet-500 to-purple-500'
      },
      {
        icon: Cloud,
        title: 'DevOps & Cloud Solutions',
        description: 'Complete DevOps implementation with AWS, Docker, CI/CD pipelines, and automated deployment strategies.',
        technologies: ['AWS', 'Docker', 'Jenkins', 'Kubernetes'],
        color: 'from-sky-500 to-blue-500'
      },
      {
        icon: Server,
        title: 'API Development & Integration',
        description: 'RESTful APIs, third-party integrations, and microservices architecture for scalable applications.',
        technologies: ['REST API', 'GraphQL', 'Microservices', 'Integration', 'Fast API'],
        color: 'from-green-500 to-teal-500'
      },
      {
        icon: Palette,
        title: 'UI/UX Design & Development',
        description: 'Modern, responsive designs with excellent user experience using Figma, Tailwind CSS, and design systems.',
        technologies: ['Figma', 'Tailwind CSS', 'Design Systems', 'Responsive'],
        color: 'from-pink-500 to-rose-500'
      }
    ]
  }
]

const stats = [
  { icon: Users, value: '65+', label: 'Happy Clients' },
  { icon: Zap, value: '175+', label: 'Projects Delivered' },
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
            Comprehensive development and blockchain services to help your business grow. 
            From software development to crypto solutions, I provide end-to-end expertise.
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
            Let's discuss your project requirements and find the perfect solution for your business needs.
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