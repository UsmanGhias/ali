import { useState, useEffect } from 'react'

interface SiteSettings {
  profileImage: string
  heroImage: string
  aboutImage: string
  backgroundImage: string
  name: string
  role: string
  about: string
  email: string
  phone: string
  location: string
  resumeLastUpdated?: string
  portfolioLastUpdated?: string
  socialLinks: {
    github: string
    linkedin: string
    twitter: string
  }
}

export function useSettings() {
  const [settings, setSettings] = useState<SiteSettings | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const response = await fetch('/api/admin/settings')
        if (!response.ok) {
          throw new Error('Failed to load settings')
        }
        const data = await response.json()
        setSettings(data)
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
        console.error('Error loading settings:', err)
      } finally {
        setIsLoading(false)
      }
    }

    loadSettings()
  }, [])

  return { settings, isLoading, error }
} 