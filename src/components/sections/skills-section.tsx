'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { skills } from '@/lib/data'
import type { SkillCategory } from '@/types'
import { NeuronsBackground } from '../NeuronsBackground'

const skillCategories = [
  { value: 'all', label: 'All Skills' },
  { value: 'programming', label: 'Programming' },
  { value: 'framework', label: 'Frameworks' },
  { value: 'database', label: 'Databases' },
  { value: 'blockchain', label: 'Blockchain' },
  { value: 'tool', label: 'Tools' },
  { value: 'cloud', label: 'Cloud' },
  { value: 'design', label: 'Design' },
]

const levelColors = {
  beginner: 'from-gray-400 to-gray-500',
  intermediate: 'from-blue-400 to-blue-500',
  advanced: 'from-green-400 to-green-500',
  expert: 'from-primary to-accent',
}

const levelPercentages = {
  beginner: 25,
  intermediate: 50,
  advanced: 75,
  expert: 95,
}

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredSkills = skills.filter(skill => {
    const matchesCategory = selectedCategory === 'all' || skill.category === selectedCategory
    const matchesSearch = searchQuery === '' || 
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.level.toLowerCase().includes(searchQuery.toLowerCase())
    
    return matchesCategory && matchesSearch
  })

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <NeuronsBackground className="absolute inset-0 z-0" />
      <div className="container mx-auto container-padding relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-section-title gradient-text mb-4">Skills & Technologies</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Here are the technologies and tools I use to bring ideas to life
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {skillCategories.map((category) => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value as SkillCategory | 'all')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category.value
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-background hover:bg-accent/10 text-foreground/70 hover:text-foreground'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <input
              type="text"
              placeholder="Search skills by name or level..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 pl-12 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300"
            />
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-foreground/40">
              🔍
            </div>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="bg-card border border-border rounded-xl p-6 max-h-[600px] overflow-y-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSkills.map((skill, index) => (
              <div
                key={skill.name}
                className="card p-6 hover:shadow-lg transition-shadow group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{skill.icon}</span>
                    <div>
                      <h3 className="font-semibold text-foreground">{skill.name}</h3>
                      <p className="text-sm text-foreground/60 capitalize">{skill.level}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-primary">
                      {skill.experience}y
                    </div>
                    <div className="text-xs text-foreground/60">experience</div>
                  </div>
                </div>

                {/* Skill Progress Bar */}
                <div className="skill-bar">
                  <div
                    style={{ width: `${levelPercentages[skill.level]}%` }}
                    className={`skill-progress bg-gradient-to-r ${levelColors[skill.level]}`}
                  />
                </div>

                {/* Skill Level Indicator */}
                <div className="flex justify-between items-center mt-2 text-xs text-foreground/60">
                  <span>Beginner</span>
                  <span>Expert</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Summary */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-3xl font-bold gradient-text">
              {skills.filter(s => s.level === 'expert').length}
            </div>
            <div className="text-sm text-foreground/60">Expert Level</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold gradient-text">
              {skills.filter(s => s.level === 'advanced').length}
            </div>
            <div className="text-sm text-foreground/60">Advanced</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold gradient-text">
              {skills.filter(s => s.category === 'programming').length}
            </div>
            <div className="text-sm text-foreground/60">Languages</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold gradient-text">
              {Math.round(skills.reduce((acc, skill) => acc + skill.experience, 0) / skills.length)}
            </div>
            <div className="text-sm text-foreground/60">Avg. Experience</div>
          </div>
        </div>
      </div>
    </section>
  )
} 