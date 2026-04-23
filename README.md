# Safia Tahir - Portfolio Website

A stunning cyberpunk-style portfolio website built with Next.js 14, featuring neon aesthetics, smooth animations, and modern UI/UX design. This portfolio showcases my journey as a Robotic AI Engineering student from Karachi.

## Features

- **Cyberpunk Neon Design**: Eye-catching cyan and purple neon theme with glowing effects
- **Highly Animated**: Smooth transitions and animations using Framer Motion
- **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Performance Optimized**: Fast loading times and efficient rendering
- **SEO Ready**: Comprehensive meta tags and OpenGraph integration
- **Accessibility**: WCAG 2.1 compliant with keyboard navigation
- **Modern Stack**: Built with Next.js 14, React 18, and Tailwind CSS

## Sections

1. **Hero Section**: Dynamic typing animation, neon glowing effects, and social links
2. **About Section**: Professional background, education, services, and achievements
3. **Skills Section**: Animated progress bars with skill proficiency levels
4. **Projects Section**: Featured projects with filtering options
5. **Contact Section**: EmailJS integration with contact form and direct contact info
6. **Footer**: Quick links, social media, and copyright information

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **UI Library**: React 18
- **Styling**: Tailwind CSS 3.4
- **Animations**: Framer Motion
- **Icons**: Lucide React, React Icons
- **Forms**: EmailJS
- **Fonts**: Google Fonts (Orbitron, Rajdhani)
- **Type Animation**: React Type Animation

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js 18.0 or higher
- npm (comes with Node.js) or yarn package manager

## Installation

### Step 1: Extract and Navigate

Extract the portfolio folder and open a terminal in the project directory:

```bash
cd C:\Users\Dell\OneDrive\Desktop\portfolio
```

### Step 2: Install Dependencies

Install all required packages:

```bash
npm install
```

Or if you prefer yarn:

```bash
yarn install
```

### Step 3: Run Development Server

Start the development server:

```bash
npm run dev
```

Or with yarn:

```bash
yarn dev
```

The application will start at [http://localhost:3000](http://localhost:3000)

## Customization Guide

### 1. Update Personal Information

Edit the **`lib/data.js`** file to customize your portfolio:

```javascript
// Update your personal details
export const personalInfo = {
  name: "Your Name",
  title: "Your Title/Role",
  email: "your.email@example.com",
  // ... other details
};

// Update skills
export const skills = [
  {
    category: "Your Category",
    items: [
      { name: "Skill Name", level: 85, icon: "🎯" }
    ]
  }
];

// Update projects
export const projects = [
  {
    title: "Project Name",
    description: "Project description",
    tech: ["Tech1", "Tech2"],
    // ... other details
  }
];
```

### 2. Change Color Theme

Modify **`tailwind.config.js`** to customize colors:

```javascript
colors: {
  neon: {
    cyan: '#00f0ff',    // Change to your preferred color
    purple: '#bf00ff',  // Change to your preferred color
  }
}
```

### 3. Update Fonts

Edit **`app/layout.js`** to change fonts:

```javascript
import { YourFont } from 'next/font/google';
```

### 4. Add Your Images

Place your images in the **`public/images/`** folder:
- `profile.jpg` - Your profile photo
- `project1.jpg`, `project2.jpg`, etc. - Project screenshots
- Update image paths in `lib/data.js`

### 5. Configure EmailJS (Contact Form)

To enable the contact form:

1. **Sign up at [EmailJS.com](https://www.emailjs.com/)**
2. **Create an email service** (Gmail, Outlook, etc.)
3. **Create an email template** with these variables:
   - `{{from_name}}` - Sender's name
   - `{{from_email}}` - Sender's email
   - `{{subject}}` - Email subject
   - `{{message}}` - Email message
4. **Get your credentials**:
   - Service ID
   - Template ID
   - Public Key

5. **Update `lib/data.js`**:

```javascript
export const emailJSConfig = {
  serviceID: 'your_service_id',
  templateID: 'your_template_id',
  publicKey: 'your_public_key',
};
```

## Build for Production

Create an optimized production build:

```bash
npm run build
```

Then start the production server:

```bash
npm start
```

## Deployment

### Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications:

1. **Push your code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

3. **Your site is live!**
   - Vercel will provide a URL like `https://your-portfolio.vercel.app`

### Deploy to Netlify

1. **Build your project**:
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**:
   - Go to [netlify.com](https://www.netlify.com)
   - Drag and drop your project folder
   - Or connect your GitHub repository

### Deploy to Other Platforms

The portfolio can be deployed to any platform that supports Node.js:
- **AWS Amplify**
- **Google Cloud Platform**
- **DigitalOcean**
- **Heroku**

## Project Structure

```
portfolio/
├── app/
│   ├── layout.js          # Root layout with metadata and fonts
│   ├── page.js            # Main homepage
│   ├── globals.css        # Global styles and animations
│   └── favicon.ico        # Favicon
├── components/
│   ├── Navbar.jsx         # Navigation component
│   ├── Hero.jsx           # Hero section with typing animation
│   ├── About.jsx          # About section
│   ├── Skills.jsx         # Skills with progress bars
│   ├── Projects.jsx       # Projects showcase
│   ├── Contact.jsx        # Contact form
│   └── Footer.jsx         # Footer component
├── lib/
│   └── data.js            # Centralized portfolio data
├── public/
│   └── images/            # Static images
├── tailwind.config.js     # Tailwind configuration
├── next.config.js         # Next.js configuration
├── postcss.config.js      # PostCSS configuration
├── package.json           # Dependencies and scripts
└── README.md             # This file
```

## Performance Optimization

This portfolio is optimized for performance:
- ✅ Next.js Image optimization
- ✅ Code splitting and lazy loading
- ✅ Efficient animations with Framer Motion
- ✅ Minified CSS and JavaScript
- ✅ Optimized font loading

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Issue: Dependencies not installing

**Solution**: Clear npm cache and try again
```bash
npm cache clean --force
npm install
```

### Issue: Port 3000 already in use

**Solution**: Use a different port
```bash
npm run dev -- -p 3001
```

### Issue: Images not loading

**Solution**: Ensure images are in `public/images/` and paths in `lib/data.js` are correct

### Issue: EmailJS not working

**Solution**: Verify your EmailJS credentials in `lib/data.js` and check the browser console for errors

## Customization Tips

1. **Change Animation Speed**: Modify `duration` values in Framer Motion animations
2. **Add More Sections**: Create new components in `components/` folder
3. **Modify Layout**: Edit `app/page.js` to rearrange sections
4. **Add Blog**: Create a new route in `app/blog/` folder
5. **Add Resume Download**: Place PDF in `public/` and link from About section

## SEO Optimization

The portfolio includes:
- Meta tags for search engines
- OpenGraph tags for social media
- Twitter Card tags
- Structured data (can be added)
- Sitemap (can be generated)

To improve SEO further:
1. Add a `sitemap.xml`
2. Create a `robots.txt`
3. Add Google Analytics
4. Submit to Google Search Console

## Support & Contact

If you have any questions or need assistance:

- **Email**: safiatahir2211@gmail.com
- **WhatsApp**: 03042043314
- **LinkedIn**: [Safia Rafeeq](https://www.linkedin.com/in/safia-rafeeq-9069ab37a)
- **GitHub**: [safiatahir2211-ui](https://github.com/safiatahir2211-ui)

## License

This project is open source and available under the [MIT License](LICENSE).

## Credits

- **Design & Development**: Safia Tahir
- **Framework**: Next.js by Vercel
- **Animations**: Framer Motion
- **Icons**: Lucide React, React Icons
- **Fonts**: Google Fonts

---

**Made with ❤️ using Next.js, Tailwind CSS, and Framer Motion**

**© 2026 Safia Tahir. All rights reserved.**
