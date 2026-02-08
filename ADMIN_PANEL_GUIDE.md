# Admin Panel Guide

## Overview
This portfolio includes a comprehensive admin panel for managing projects, site settings, and content. The admin panel has been updated with new routes for better security and functionality.

## Access Information

### New Admin Panel URL
- **Dashboard URL**: `http://localhost:3000/dashboard` (or your domain/dashboard)
- **Password**: `usmanghias533`

### Old Admin Route
- The old `/admin` route now redirects to `/dashboard` for backward compatibility

## API Endpoints

### New API Routes (Updated)
All admin API endpoints have been moved from `/api/admin/*` to `/api/manage/*`:

- **Projects**: `/api/manage/projects`
- **Settings**: `/api/manage/settings`
- **Images**: `/api/manage/images`
- **Image Upload**: `/api/manage/images/upload`
- **Image Delete**: `/api/manage/images/delete`

## Features

### 1. Project Management
- ✅ **Add New Projects**: Create projects with full details
- ✅ **Edit Existing Projects**: Modify project information
- ✅ **Delete Projects**: Remove projects from the portfolio
- ✅ **Project Categories**: Web Development, Mobile App, Odoo, Full Stack, AI & ML, etc.
- ✅ **Project Status**: Completed, In Progress, Planned, On Hold
- ✅ **Featured Projects**: Mark projects as featured
- ✅ **Technologies**: Add technology tags
- ✅ **URLs**: Live demo and GitHub repository links
- ✅ **Client Information**: Add client details
- ✅ **Challenges & Solutions**: Document project challenges and solutions

### 2. Site Settings
- ✅ **Personal Information**: Name, role, about, contact details
- ✅ **Social Links**: GitHub, LinkedIn, Twitter
- ✅ **Images**: Profile, hero, about, and background images
- ✅ **Image Management**: Upload, organize, and delete images

### 3. Fixed Issues
- ✅ **API Functionality**: POST requests now work correctly
- ✅ **Project Creation**: New projects get unique IDs automatically
- ✅ **Error Handling**: Better error messages and logging
- ✅ **Route Security**: Changed from `/admin` to `/dashboard`
- ✅ **API Security**: Changed from `/api/admin` to `/api/manage`

## How to Use

### 1. Access the Dashboard
1. Navigate to `http://localhost:3000/dashboard`
2. Enter the password: `usmanghias533`
3. Click "Login"

### 2. Managing Projects
1. Click on the "Projects" tab
2. To add a new project:
   - Click "Add Project"
   - Fill in all required fields:
     - Project Title (required)
     - Short Description (required)
     - Detailed Description (required)
     - Category
     - Technologies (comma-separated)
     - Status
     - Start Date
   - Optional fields:
     - Live URL
     - GitHub URL
     - Client
     - Challenges
     - Solutions
   - Check "Featured Project" if applicable
   - Click "Save Project"

3. To edit a project:
   - Click the edit (pencil) icon on any project
   - Modify the fields
   - Click "Save Project"

4. To delete a project:
   - Click the delete (trash) icon on any project
   - Confirm deletion

### 3. Managing Site Settings
1. Click on the "Site Settings" tab
2. Update personal information
3. Modify social links
4. Upload new images for different sections
5. Click "Save Settings"

## Technical Details

### Project Data Structure
```json
{
  "_id": "unique-id",
  "title": "Project Title",
  "description": "Short description",
  "longDescription": "Detailed description",
  "category": "web-development",
  "technologies": ["React", "Node.js"],
  "images": [],
  "liveUrl": "https://example.com",
  "githubUrl": "https://github.com/user/repo",
  "featured": false,
  "status": "completed",
  "startDate": "2024-01-01",
  "client": "Client Name",
  "challenges": ["Challenge 1", "Challenge 2"],
  "solutions": ["Solution 1", "Solution 2"],
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

### API Endpoints Details

#### GET /api/manage/projects
- Returns all projects
- No authentication required for public access

#### POST /api/manage/projects
- Creates a new project
- Automatically generates unique ID and timestamps
- Requires valid project data

#### PUT /api/manage/projects
- Updates existing project
- Requires project with existing `_id`
- Updates `updatedAt` timestamp

#### DELETE /api/manage/projects?id={projectId}
- Deletes project by ID
- Requires project ID as query parameter

## File Structure
```
src/
├── app/
│   ├── admin/
│   │   └── page.tsx (redirect to dashboard)
│   ├── dashboard/
│   │   └── page.tsx (main admin panel)
│   └── api/
│       └── manage/
│           ├── projects/
│           │   └── route.ts
│           ├── settings/
│           │   └── route.ts
│           └── images/
│               ├── route.ts
│               ├── upload/
│               │   └── route.ts
│               └── delete/
│                   └── route.ts
├── components/
│   └── admin/
│       ├── SiteSettings.tsx
│       └── ImageManager.tsx
└── data/
    ├── projects.json (project data)
    └── settings.json (site settings)
```

## Security Notes
- The admin panel uses simple password authentication
- For production, consider implementing proper authentication (JWT, OAuth, etc.)
- The API routes have been changed from `/admin` to `/manage` for better security
- All sensitive operations are logged for debugging

## Troubleshooting

### Common Issues and Solutions

1. **Projects not saving**
   - ✅ Fixed: API now generates unique IDs automatically
   - Check browser console for error messages
   - Verify all required fields are filled

2. **API not working**
   - ✅ Fixed: Updated all API routes to `/api/manage/*`
   - Ensure development server is running
   - Check network tab in browser dev tools

3. **Authentication issues**
   - Clear browser localStorage: `localStorage.clear()`
   - Ensure password is exactly: `usmanghias533`

4. **Images not uploading**
   - Check file size (max 10MB)
   - Ensure file type is supported (JPEG, PNG, WebP, GIF)
   - Verify upload directory permissions

## Development Commands
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Recent Updates
- ✅ Changed admin URL from `/admin` to `/dashboard`
- ✅ Changed API routes from `/api/admin/*` to `/api/manage/*`
- ✅ Fixed project creation API (POST endpoint)
- ✅ Added automatic ID generation for new projects
- ✅ Improved error handling and logging
- ✅ Added timestamps for project creation and updates
- ✅ Maintained password as `usmanghias533`
- ✅ Added redirect from old admin route to new dashboard 