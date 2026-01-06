# Portfolio Template Guide

This is a professional, modern portfolio website template with a black theme and purple/pink accents.

## 📁 Project Structure

```
src/
├── components/          # All section components
│   ├── Navigation.jsx  # Navigation bar component
│   ├── Hero.jsx        # Hero/landing section
│   ├── About.jsx       # About me section
│   ├── Skills.jsx      # Skills & technologies section
│   ├── Projects.jsx    # Projects showcase section
│   ├── Contact.jsx     # Contact form section
│   └── Footer.jsx      # Footer component
├── App.jsx             # Main app component
├── App.css             # Custom animations and styles
├── index.css           # Global styles & Tailwind imports
└── main.jsx            # App entry point
```

## 🎨 Customization Guide

### 1. Hero Section (`components/Hero.jsx`)
- Replace `[Your Name]` with your actual name
- Update `[Your Professional Title/Description]` with your title

### 2. About Section (`components/About.jsx`)
- Replace placeholder text with your personal information
- Add your profile image (replace the emoji or uncomment the img tag)

### 3. Skills Section (`components/Skills.jsx`)
- Update the `skills` array with your actual skills and proficiency levels (0-100)
- Update the `technologies` array with your tech stack and icons

### 4. Projects Section (`components/Projects.jsx`)
- Replace project data in the `projects` array with your actual projects
- Update `link` and `github` URLs
- Modify descriptions and tech stacks

### 5. Contact Section (`components/Contact.jsx`)
- Update `socialLinks` array with your actual social media URLs
- Configure form submission (integrate with Formspree, EmailJS, or your backend)
- Update email address in the Email link

### 6. Navigation (`components/Navigation.jsx`)
- Optionally change the "Portfolio" brand name

## 🚀 Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## 🎯 Features

- ✅ Fully responsive design
- ✅ Smooth scrolling navigation
- ✅ Modern animations and transitions
- ✅ Black theme with purple/pink accents
- ✅ Mobile-friendly navigation menu
- ✅ Contact form ready for integration
- ✅ Component-based architecture
- ✅ Easy to customize

## 📝 Notes

- All placeholder content is marked with `[brackets]` for easy identification
- Tailwind CSS warnings in the editor are normal and won't affect functionality
- Make sure to replace all placeholder links (`#`) with actual URLs
- Test the contact form integration before deploying

## 🛠️ Technologies Used

- React 19
- Tailwind CSS 4
- Vite
- Modern ES6+ JavaScript

Enjoy building your portfolio! 🎉



