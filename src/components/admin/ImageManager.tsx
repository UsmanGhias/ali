import React, { useState, useEffect } from 'react'
import { Upload, Trash2, RefreshCw } from 'lucide-react'
import Image from 'next/image'

interface ImageCategory {
  name: string
  label: string
  description: string
}

const IMAGE_CATEGORIES: ImageCategory[] = [
  { name: 'profile', label: 'Profile Images', description: 'Images used in the profile section' },
  { name: 'hero', label: 'Hero Section', description: 'Images for the hero/banner section' },
  { name: 'about', label: 'About Section', description: 'Images used in the about section' },
  { name: 'projects', label: 'Project Images', description: 'Images for project showcases' },
  { name: 'background', label: 'Background Images', description: 'Background images used across the site' }
]

export default function ImageManager() {
  const [selectedCategory, setSelectedCategory] = useState<string>('profile')
  const [images, setImages] = useState<string[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  const loadImages = async (category: string) => {
    try {
      const response = await fetch(`/api/manage/images?category=${category}`)
      if (response.ok) {
        const data = await response.json()
        setImages(data.images || [])
      }
    } catch (error) {
      console.error('Error loading images:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    setIsLoading(true)
    loadImages(selectedCategory)
  }, [selectedCategory])

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files?.length) return

    setIsUploading(true)
    setUploadProgress(0)

    const formData = new FormData()
    Array.from(files).forEach(file => {
      formData.append('images', file)
    })
    formData.append('category', selectedCategory)

    try {
      const response = await fetch('/api/manage/images/upload', {
        method: 'POST',
        body: formData
      })

      if (response.ok) {
        const data = await response.json()
        setImages(prev => [...prev, ...data.files])
      } else {
        throw new Error('Upload failed')
      }
    } catch (error) {
      console.error('Error uploading images:', error)
      alert('Failed to upload images')
    } finally {
      setIsUploading(false)
      setUploadProgress(0)
    }
  }

  const handleDelete = async (imagePath: string) => {
    if (!confirm('Are you sure you want to delete this image?')) return

    try {
      const response = await fetch('/api/manage/images/delete', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          category: selectedCategory,
          imagePath
        })
      })

      if (response.ok) {
        setImages(prev => prev.filter(img => img !== imagePath))
      } else {
        throw new Error('Delete failed')
      }
    } catch (error) {
      console.error('Error deleting image:', error)
      alert('Failed to delete image')
    }
  }

  return (
    <div className="space-y-6">
      {/* Category Selection */}
      <div className="flex flex-wrap gap-4 p-4 bg-accent/10 rounded-lg">
        {IMAGE_CATEGORIES.map(category => (
          <button
            key={category.name}
            onClick={() => setSelectedCategory(category.name)}
            className={`px-4 py-2 rounded-lg transition-colors ${
              selectedCategory === category.name
                ? 'bg-primary text-primary-foreground'
                : 'bg-background hover:bg-accent'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Upload Section */}
      <div className="border-2 border-dashed border-border rounded-lg p-6">
        <div className="text-center">
          <input
            type="file"
            id="image-upload"
            multiple
            accept="image/*"
            onChange={handleUpload}
            className="hidden"
            disabled={isUploading}
          />
          <label
            htmlFor="image-upload"
            className="flex flex-col items-center cursor-pointer"
          >
            <Upload
              size={40}
              className={`mb-2 ${isUploading ? 'animate-bounce text-primary' : 'text-foreground/50'}`}
            />
            <span className="text-lg font-medium mb-1">
              {isUploading ? 'Uploading...' : 'Click to upload images'}
            </span>
            <span className="text-sm text-foreground/70">
              {IMAGE_CATEGORIES.find(c => c.name === selectedCategory)?.description}
            </span>
          </label>
        </div>
      </div>

      {/* Image Grid */}
      <div className="relative">
        {isLoading ? (
          <div className="flex items-center justify-center h-40">
            <RefreshCw className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((image, index) => (
              <div
                key={index}
                className="group relative aspect-square bg-accent rounded-lg overflow-hidden"
              >
                <Image
                  src={image}
                  alt={`${selectedCategory} image ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button
                    onClick={() => handleDelete(image)}
                    className="p-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
} 