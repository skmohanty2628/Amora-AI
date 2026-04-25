# 💎 Luxury Romance App - AI-Powered Love Experience

<div align="center">
  <h3>✨ Where Love Becomes Art ✨</h3>
  <p>A premium, AI-powered romantic web application with WhatsApp integration</p>
</div>

---

## 🌟 Features

### 🤖 AI-Powered Content Generation
- **Love Letter Generator** - Unique, personalized letters every time
- **Love Poem Creator** - Beautiful romantic poetry
- **Date Idea Generator** - Creative, unique date suggestions
- **100 Reasons I Love You** - AI-generated heartfelt reasons
- **Love Story Creator** - Magical short stories about you both

### 💕 Interactive Love Games
- **Date Request Game** - The famous "shrinking No button" with celebrations
- **Love Fortune Teller** - Romantic predictions
- **Virtual Gift Box** - Unwrap surprises and gifts

### 📱 WhatsApp Integration
- **Direct Sharing** - Send AI-generated content to WhatsApp
- **Pre-formatted Messages** - Beautiful formatting with emojis
- **One-Click Sending** - Instant romantic messages

### 🎨 Premium Design
- **Luxury Aesthetic** - Burgundy, rose gold, and elegant gradients
- **Glass Morphism** - Modern blur effects
- **Smooth Animations** - Confetti, floating, and transitions
- **Mobile Responsive** - Perfect on all devices

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** or **yarn** package manager
- **Groq API Key** (FREE) - [Get it here](https://console.groq.com)

### Installation

1. **Extract the ZIP file**
   ```bash
   unzip luxury-romance-app.zip
   cd luxury-romance-app
   ```

2. **Set up Groq API** (REQUIRED - takes 2 minutes!)
   
   **Get your FREE API key:**
   - Go to [https://console.groq.com](https://console.groq.com)
   - Sign up (it's free!)
   - Create an API key
   - Copy the key (starts with `gsk_`)
   
   **Create `.env` file in project root:**
   ```bash
   # Copy the example file
   cp .env.example .env
   
   # Then edit .env and add your key:
   VITE_GROQ_API_KEY=gsk_your_actual_key_here
   ```
   
   📖 **Need detailed help?** Check `GROQ_SETUP.md`!

3. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open in browser**
   - The app will automatically open at `http://localhost:3000`
   - If not, manually navigate to that URL

---

## 📦 Build for Production

To create a production-ready build:

```bash
npm run build
# or
yarn build
```

The optimized files will be in the `dist/` folder. You can deploy these to any static hosting service:
- **Netlify** - Just drag & drop the `dist` folder
- **Vercel** - Connect your GitHub repo
- **GitHub Pages** - Use the `dist` folder
- **Firebase Hosting** - Deploy with Firebase CLI

---

## 🎯 How to Use

### 1. Setup
- Enter your name
- Enter your partner's name
- (Optional) Enter their WhatsApp number for direct sharing

### 2. Explore Experiences
Choose from 8 romantic experiences:
- 📅 **Date Request** - Ask them on a date (with the famous shrinking "No" button!)
- 💌 **Love Letter** - AI-generated personalized letters
- ✨ **Love Poem** - Beautiful romantic poetry
- 🧭 **Date Ideas** - Creative date suggestions
- ❤️ **Love Reasons** - 10 reasons why they're special
- ⭐ **Love Fortune** - Romantic predictions
- 🎁 **Gift Box** - Virtual surprises
- 📖 **Love Story** - Your tale in words

### 3. Generate & Share
- Click to generate AI content (unique every time!)
- Share directly to WhatsApp with one click
- Or enjoy together in the app

---

## 💡 Customization

### Change Colors
Edit the gradient colors in `src/App.jsx` at the bottom in the `styles` constant:

```javascript
// Find these lines and change colors:
background: linear-gradient(135deg, #2d1b2e 0%, #1a0f1a 25%, ...);
background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
```

### Change Fonts
Update the Google Fonts import in the styles section:

```javascript
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap');
```

### Add More Features
The code is well-structured and commented. You can easily add:
- More games/experiences
- Different AI prompts
- Custom animations
- Additional sharing options

---

## 🔧 Tech Stack

- **React 18** - Modern UI library
- **Vite** - Lightning-fast build tool
- **Lucide React** - Beautiful icons
- **Groq API** - Ultra-fast AI content generation (FREE!)
- **WhatsApp API** - Direct messaging

---

## 📱 Mobile Support

The app is fully responsive and works perfectly on:
- ✅ iPhone & Android phones
- ✅ Tablets (iPad, etc.)
- ✅ Desktop browsers
- ✅ All screen sizes

---

## 🎨 Design Philosophy

**Luxury/Refined Aesthetic**
- Inspired by high-end jewelry websites
- Romantic Valentine's day vibes
- Sophisticated color palette
- Professional typography
- Emotional impact

---

## ❓ FAQ

### Q: Do I need a Groq API key?
**A:** Yes! But it's completely FREE and takes 2 minutes to get. Check `GROQ_SETUP.md` for step-by-step instructions.

### Q: How much does Groq API cost?
**A:** The free tier is very generous:
- 30 requests/minute
- 14,400 requests/day
- $0 cost!
- More than enough for personal use

### Q: Does WhatsApp integration work on desktop?
**A:** Yes! It opens WhatsApp Web on desktop and the WhatsApp app on mobile.

### Q: Can I deploy this for free?
**A:** Yes! You can deploy to Netlify, Vercel, or GitHub Pages for free.

### Q: Is the AI content unique every time?
**A:** Yes! Claude generates fresh, personalized content with each request.

### Q: Can others use this for their relationships?
**A:** Absolutely! Just enter your names in the setup screen. It's fully customizable.

---

## 🎁 Perfect For

- 💕 Asking someone on a date
- 💌 Sending romantic messages
- 🌍 Long-distance relationships
- 🎂 Birthdays & anniversaries
- 💖 Just because you love them!

---

## 🐛 Troubleshooting

### App won't start?
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### AI generation not working?
- Check your internet connection
- The Claude API needs network access
- Try refreshing the page

### WhatsApp not opening?
- Make sure the phone number includes country code
- Format: +1234567890
- Check that WhatsApp is installed

---

## 📄 License

MIT License - Feel free to use, modify, and share!

---

## 💝 Made with Love

Created to help you express your feelings in the most beautiful way possible. Every feature is designed to create magical moments and strengthen connections.

**Enjoy creating romantic memories!** ✨👑💕

---

<div align="center">
  <p><strong>Questions or issues?</strong> Check the code comments for detailed explanations.</p>
  <p>💎 <em>Amour Éternel - Where Love Becomes Art</em> 💎</p>
</div>
