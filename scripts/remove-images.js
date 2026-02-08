const fs = require('fs');
const path = require('path');

// Script to remove images from projects.json for content-only deployment
const projectsPath = path.join(__dirname, '../data/projects.json');

try {
  // Read the current projects data
  const projectsData = JSON.parse(fs.readFileSync(projectsPath, 'utf8'));
  
  // Remove images from each project and set fallback
  const updatedProjects = projectsData.map(project => ({
    ...project,
    images: ["/images/background.png"] // Use only the background image as fallback
  }));
  
  // Write the updated data back
  fs.writeFileSync(projectsPath, JSON.stringify(updatedProjects, null, 2));
  
  console.log('✅ Successfully removed images from projects.json');
  console.log('📝 All projects now use the background image as fallback');
  console.log('🚀 Ready for content-only deployment!');
  
} catch (error) {
  console.error('❌ Error updating projects.json:', error.message);
} 