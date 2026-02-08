import React, { useState, useEffect } from 'react'
import { Save, Image as ImageIcon } from 'lucide-react'
import Image from 'next/image'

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
  socialLinks: {
    github: string
    linkedin: string
    twitter: string
  }
}

export default function SiteSettings() {
  const [settings, setSettings] = useState<SiteSettings | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = async () => {
    try {
      const response = await fetch('/api/manage/settings')
      if (response.ok) {
        const data = await response.json()
        setSettings(data)
      }
    } catch (error) {
      console.error('Error loading settings:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleImageSelect = async (imageType: keyof SiteSettings, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const formData = new FormData()
    formData.append('images', file)
    formData.append('category', imageType.replace('Image', '').toLowerCase())

    try {
      const response = await fetch('/api/manage/images/upload', {
        method: 'POST',
        body: formData
      })

      if (response.ok) {
        const data = await response.json()
        if (data.files?.[0]) {
          setSettings(prev => prev ? {
            ...prev,
            [imageType]: data.files[0]
          } : null)
        }
      }
    } catch (error) {
      console.error('Error uploading image:', error)
      alert('Failed to upload image')
    }
  }

  const handleSave = async () => {
    if (!settings) return

    setIsSaving(true)
    try {
      const response = await fetch('/api/manage/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(settings)
      })

      if (response.ok) {
        alert('Settings saved successfully')
      } else {
        throw new Error('Failed to save settings')
      }
    } catch (error) {
      console.error('Error saving settings:', error)
      alert('Failed to save settings')
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return <div className="p-4">Loading settings...</div>
  }

  if (!settings) {
    return <div className="p-4">Error loading settings</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Site Settings</h2>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 flex items-center space-x-2"
        >
          <Save size={20} />
          <span>{isSaving ? 'Saving...' : 'Save Settings'}</span>
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Images Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Site Images</h3>
          
          {/* Profile Image */}
          <div className="space-y-2">
            <label className="block text-sm font-medium">Profile Image</label>
            <div className="flex items-center space-x-4">
              <div className="relative w-24 h-24 bg-accent rounded-lg overflow-hidden">
                <Image
                  src={settings.profileImage}
                  alt="Profile"
                  fill
                  className="object-cover"
                />
              </div>
              <input
                type="file"
                id="profile-image"
                accept="image/*"
                onChange={(e) => handleImageSelect('profileImage', e)}
                className="hidden"
              />
              <label
                htmlFor="profile-image"
                className="px-4 py-2 bg-accent hover:bg-accent/80 rounded-lg cursor-pointer flex items-center space-x-2"
              >
                <ImageIcon size={20} />
                <span>Change Image</span>
              </label>
            </div>
          </div>

          {/* Hero Image */}
          <div className="space-y-2">
            <label className="block text-sm font-medium">Hero Image</label>
            <div className="flex items-center space-x-4">
              <div className="relative w-24 h-24 bg-accent rounded-lg overflow-hidden">
                <Image
                  src={settings.heroImage}
                  alt="Hero"
                  fill
                  className="object-cover"
                />
              </div>
              <input
                type="file"
                id="hero-image"
                accept="image/*"
                onChange={(e) => handleImageSelect('heroImage', e)}
                className="hidden"
              />
              <label
                htmlFor="hero-image"
                className="px-4 py-2 bg-accent hover:bg-accent/80 rounded-lg cursor-pointer flex items-center space-x-2"
              >
                <ImageIcon size={20} />
                <span>Change Image</span>
              </label>
            </div>
          </div>

          {/* About Image */}
          <div className="space-y-2">
            <label className="block text-sm font-medium">About Image</label>
            <div className="flex items-center space-x-4">
              <div className="relative w-24 h-24 bg-accent rounded-lg overflow-hidden">
                <Image
                  src={settings.aboutImage}
                  alt="About"
                  fill
                  className="object-cover"
                />
              </div>
              <input
                type="file"
                id="about-image"
                accept="image/*"
                onChange={(e) => handleImageSelect('aboutImage', e)}
                className="hidden"
              />
              <label
                htmlFor="about-image"
                className="px-4 py-2 bg-accent hover:bg-accent/80 rounded-lg cursor-pointer flex items-center space-x-2"
              >
                <ImageIcon size={20} />
                <span>Change Image</span>
              </label>
            </div>
          </div>

          {/* Background Image */}
          <div className="space-y-2">
            <label className="block text-sm font-medium">Background Image</label>
            <div className="flex items-center space-x-4">
              <div className="relative w-24 h-24 bg-accent rounded-lg overflow-hidden">
                <Image
                  src={settings.backgroundImage}
                  alt="Background"
                  fill
                  className="object-cover"
                />
              </div>
              <input
                type="file"
                id="background-image"
                accept="image/*"
                onChange={(e) => handleImageSelect('backgroundImage', e)}
                className="hidden"
              />
              <label
                htmlFor="background-image"
                className="px-4 py-2 bg-accent hover:bg-accent/80 rounded-lg cursor-pointer flex items-center space-x-2"
              >
                <ImageIcon size={20} />
                <span>Change Image</span>
              </label>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Personal Information</h3>
          
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              value={settings.name}
              onChange={(e) => setSettings({ ...settings, name: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Role</label>
            <input
              type="text"
              value={settings.role}
              onChange={(e) => setSettings({ ...settings, role: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">About</label>
            <textarea
              value={settings.about}
              onChange={(e) => setSettings({ ...settings, about: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={settings.email}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input
              type="tel"
              value={settings.phone}
              onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Location</label>
            <input
              type="text"
              value={settings.location}
              onChange={(e) => setSettings({ ...settings, location: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-medium">Social Links</h4>
            
            <div>
              <label className="block text-sm text-foreground/70 mb-1">GitHub</label>
              <input
                type="url"
                value={settings.socialLinks.github}
                onChange={(e) => setSettings({
                  ...settings,
                  socialLinks: { ...settings.socialLinks, github: e.target.value }
                })}
                className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm text-foreground/70 mb-1">LinkedIn</label>
              <input
                type="url"
                value={settings.socialLinks.linkedin}
                onChange={(e) => setSettings({
                  ...settings,
                  socialLinks: { ...settings.socialLinks, linkedin: e.target.value }
                })}
                className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm text-foreground/70 mb-1">Twitter</label>
              <input
                type="url"
                value={settings.socialLinks.twitter}
                onChange={(e) => setSettings({
                  ...settings,
                  socialLinks: { ...settings.socialLinks, twitter: e.target.value }
                })}
                className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 