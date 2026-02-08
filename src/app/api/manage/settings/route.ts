import { readFile, writeFile } from 'fs/promises'
import path from 'path'

const SETTINGS_FILE = path.join(process.cwd(), 'data', 'settings.json')

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

async function getSettings() {
  try {
    const data = await readFile(SETTINGS_FILE, 'utf-8')
    const settings = JSON.parse(data)
    
    // Return the settings in the format expected by the admin panel
    return {
      profileImage: settings.personalInfo?.profileImage || '/images/me.png',
      heroImage: settings.heroSection?.heroImage || '/images/me.png',
      aboutImage: settings.aboutSection?.image || '/images/me.png',
      backgroundImage: settings.heroSection?.backgroundImage || '/images/background.png',
      name: settings.personalInfo?.name || 'Muhammad Ali Khan',
      title: settings.personalInfo?.title || 'Full Stack Developer & Software Engineer',
      bio: settings.personalInfo?.bio || 'Passionate software engineer with expertise in full-stack development, Odoo customization, and data science.',
      location: settings.personalInfo?.location || 'Samundri, Punjab, Pakistan',
      email: settings.personalInfo?.email || 'iali-raza@gmail.com',
      phone: settings.personalInfo?.phone || '+44 7767559399',
      resumeLastUpdated: settings.personalInfo?.resumeLastUpdated || null,
      portfolioLastUpdated: settings.personalInfo?.portfolioLastUpdated || null,
      socialLinks: {
        github: settings.personalInfo?.socialLinks?.github || 'https://github.com/ali-raza',
        linkedin: settings.personalInfo?.socialLinks?.linkedin || 'https://www.linkedin.com/in/usman-ghias',
        twitter: settings.personalInfo?.socialLinks?.twitter || ''
      }
    }
  } catch (error) {
    console.error('Error reading settings:', error)
    // Return default settings if file doesn't exist
    return {
      profileImage: '/images/me.png',
      heroImage: '/images/me.png',
      aboutImage: '/images/me.png',
      backgroundImage: '/images/background.png',
      name: 'Muhammad Ali Khan',
      title: 'Full Stack Developer & Software Engineer',
      bio: 'Passionate software engineer with expertise in full-stack development, Odoo customization, and data science.',
      location: 'Samundri, Punjab, Pakistan',
      email: 'iali-raza@gmail.com',
      phone: '+44 7767559399',
      socialLinks: {
        github: 'https://github.com/ali-raza',
        linkedin: 'https://www.linkedin.com/in/usman-ghias',
        twitter: ''
      }
    }
  }
}

async function updateSettings(updates: any) {
  try {
    const data = await readFile(SETTINGS_FILE, 'utf-8')
    const settings = JSON.parse(data)
    
    // Update the settings structure to match data/settings.json format
    if (updates.profileImage) settings.personalInfo.profileImage = updates.profileImage
    if (updates.heroImage) settings.heroSection.heroImage = updates.heroImage
    if (updates.aboutImage) settings.aboutSection.image = updates.aboutImage
    if (updates.backgroundImage) settings.heroSection.backgroundImage = updates.backgroundImage
    if (updates.name) settings.personalInfo.name = updates.name
    if (updates.title) settings.personalInfo.title = updates.title
    if (updates.bio) settings.personalInfo.bio = updates.bio
    if (updates.location) settings.personalInfo.location = updates.location
    if (updates.email) settings.personalInfo.email = updates.email
    if (updates.phone) settings.personalInfo.phone = updates.phone
    if (updates.socialLinks) {
      if (updates.socialLinks.github) settings.personalInfo.socialLinks.github = updates.socialLinks.github
      if (updates.socialLinks.linkedin) settings.personalInfo.socialLinks.linkedin = updates.socialLinks.linkedin
      if (updates.socialLinks.twitter) settings.personalInfo.socialLinks.twitter = updates.socialLinks.twitter
    }

    await writeFile(SETTINGS_FILE, JSON.stringify(settings, null, 2))
    return settings
  } catch (error) {
    console.error('Error updating settings:', error)
    throw error
  }
}

export async function GET() {
  try {
    const settings = await getSettings()
    return new Response(
      JSON.stringify(settings),
      { 
        status: 200,
        headers: {
          'Content-Type': 'application/json'
        }
      }
    )
  } catch (error) {
    console.error('Error reading settings:', error)
    return new Response(
      JSON.stringify({ error: 'Failed to read settings' }),
      { 
        status: 500,
        headers: {
          'Content-Type': 'application/json'
        }
      }
    )
  }
}

export async function POST(request: Request) {
  try {
    const updates = await request.json()
    await updateSettings(updates)
    const newSettings = await getSettings()

    return new Response(
      JSON.stringify(newSettings),
      { 
        status: 200,
        headers: {
          'Content-Type': 'application/json'
        }
      }
    )
  } catch (error) {
    console.error('Error updating settings:', error)
    return new Response(
      JSON.stringify({ error: 'Failed to update settings' }),
      { 
        status: 500,
        headers: {
          'Content-Type': 'application/json'
        }
      }
    )
  }
} 