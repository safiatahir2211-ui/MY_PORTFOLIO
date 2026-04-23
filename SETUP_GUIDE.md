# Quick Setup Guide - Safia Tahir Portfolio

Assalam-o-Alaikum! Yeh aapke portfolio ki quick setup guide hai.

## Step 1: Install Dependencies

Terminal mein yeh command run karein:

```bash
cd C:\Users\Dell\OneDrive\Desktop\portfolio
npm install
```

Wait karein jab tak saare packages install na ho jayein (2-3 minutes lag sakte hain).

## Step 2: Run the Portfolio

Development server start karein:

```bash
npm run dev
```

Browser mein jaayein: **http://localhost:3000**

## Step 3: Customize Your Data

**`lib/data.js`** file ko open karein aur apni details update karein:

### Personal Info Update:
- Name, email, location waghaira already aapki details se filled hai
- Agar kuch change karna ho to edit kar lein

### Skills Update:
- Skills already AI/Robotics related add ki hui hain
- Agar aur skills add karni hain ya level change karna hai:
  ```javascript
  { name: "Your Skill", level: 85, icon: "🎯" }
  ```

### Projects Update:
- 4 sample projects already added hain
- Apne real projects ke saath replace karein:
  ```javascript
  {
    title: "Your Project Name",
    description: "What it does",
    tech: ["React", "Python", "etc"],
    github: "your-github-link",
    demo: "live-demo-link",
    featured: true
  }
  ```

## Step 4: Add Your Images

**`public/images/`** folder mein apni images add karein:
- `profile.jpg` - Apni professional photo
- `project1.jpg`, `project2.jpg`, etc. - Project screenshots

Agar images nahi hain to bhi chalega, default placeholders hain.

## Step 5: Setup EmailJS (Optional)

Contact form ko enable karne ke liye:

1. **EmailJS.com** pe jaayein aur sign up karein
2. Email service setup karein (Gmail recommend hai)
3. Template banayein with variables: `{{from_name}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`
4. Service ID, Template ID, aur Public Key copy karein
5. **`lib/data.js`** mein update karein:

```javascript
export const emailJSConfig = {
  serviceID: 'your_service_id',
  templateID: 'your_template_id',
  publicKey: 'your_public_key',
};
```

## Step 6: Build & Deploy

### Local Testing:
```bash
npm run build
npm start
```

### Deploy to Vercel (Easiest):
1. GitHub pe account banayein (agar nahi hai)
2. New repository create karein
3. Code upload karein:
   ```bash
   git init
   git add .
   git commit -m "My portfolio"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
4. **Vercel.com** pe jaayein
5. "New Project" click karein
6. GitHub repo import karein
7. Deploy button click karein

**Done!** Aapka portfolio live ho jayega!

## Color Theme Customization

Agar neon colors change karne hain:

**`tailwind.config.js`** mein edit karein:

```javascript
colors: {
  neon: {
    cyan: '#00f0ff',    // Change this
    purple: '#bf00ff',  // And this
  }
}
```

## Common Issues & Solutions

### Issue 1: npm install failed
**Solution**: Node.js latest version install karein aur phir se try karein

### Issue 2: Port 3000 already in use
**Solution**: Different port use karein
```bash
npm run dev -- -p 3001
```

### Issue 3: Page not loading properly
**Solution**: Browser cache clear karein (Ctrl + Shift + Delete)

## Important Files to Edit

1. **`lib/data.js`** - Your personal information, skills, projects
2. **`tailwind.config.js`** - Colors and theme
3. **`app/layout.js`** - SEO metadata
4. **`public/images/`** - Your images

## What You DON'T Need to Edit

- Component files (`.jsx` files in `components/`)
- `app/globals.css` (unless you want to change animations)
- Configuration files (`next.config.js`, `postcss.config.js`)

## Need Help?

Agar koi problem aayi to:
1. README.md file check karein
2. Terminal mein error message dekhen
3. Browser console check karein (F12 press karein)

## Final Checklist

- [ ] Dependencies installed (`npm install` done)
- [ ] Development server running (`npm run dev` working)
- [ ] Personal data updated in `lib/data.js`
- [ ] Images added in `public/images/`
- [ ] EmailJS configured (optional)
- [ ] Everything looks good at localhost:3000
- [ ] Ready to deploy!

---

**Congratulations! Your amazing cyberpunk portfolio is ready! 🚀**

Agar aur kuch customize karna ho to README.md mein detailed instructions hain.

**Best of luck with your AI & Robotics journey!**
