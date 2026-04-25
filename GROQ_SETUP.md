# 🚀 Groq API Setup Guide

## 📝 Step 1: Get Your Groq API Key

### **Option A: Get FREE Groq API Key** (Recommended)

1. **Go to Groq Console**
   - Visit: [https://console.groq.com](https://console.groq.com)

2. **Sign Up / Log In**
   - Click "Sign Up" (top right)
   - Use Google, GitHub, or Email
   - **It's completely FREE!** ✨

3. **Create API Key**
   - Go to "API Keys" section
   - Click "Create API Key"
   - Give it a name (e.g., "Luxury Romance App")
   - **Copy the key** - you won't see it again!

4. **Save Your Key**
   - It looks like: `gsk_abcd1234efgh5678ijkl...`
   - Keep it secret and secure! 🔒

---

## 💻 Step 2: Configure Your App

### **Create .env File**

1. **In your project root**, create a file named `.env` (no extension!)

2. **Add your API key:**
   ```bash
   VITE_GROQ_API_KEY=gsk_your_actual_api_key_here
   VITE_GROQ_MODEL=llama-3.3-70b-versatile
   ```

3. **Replace** `gsk_your_actual_api_key_here` with your real key

### **⚠️ IMPORTANT:**
- Never commit `.env` to GitHub!
- `.gitignore` already excludes it
- Share `.env.example` instead

---

## 🎯 Step 3: Available Groq Models

Choose the best model for your needs:

### **Recommended for Romance App:**

```bash
# Best balance (RECOMMENDED)
VITE_GROQ_MODEL=llama-3.3-70b-versatile

# Fastest (good for quick responses)
VITE_GROQ_MODEL=llama-3.1-8b-instant

# Most creative (best for poetry/stories)
VITE_GROQ_MODEL=llama-3.1-70b-versatile

# Mixtral (great alternative)
VITE_GROQ_MODEL=mixtral-8x7b-32768
```

---

## 🚀 Step 4: Test Your Setup

1. **Start the app:**
   ```bash
   npm run dev
   ```

2. **Try generating content:**
   - Click "Love Letter"
   - Click "Generate Love Letter"
   - Should work instantly! ⚡

3. **If it fails:**
   - Check API key is correct
   - Verify `.env` file exists in root
   - Restart dev server: `Ctrl+C` then `npm run dev`

---

## 💰 Groq API Limits (FREE Tier)

**Free Forever Plan:**
- ✅ **Rate Limit:** 30 requests/minute
- ✅ **Daily Limit:** 14,400 requests/day
- ✅ **Speed:** Ultra-fast (fastest in the market!)
- ✅ **Cost:** $0 (completely free!)

**More than enough for your app!** 🎉

**Need more?** Upgrade to paid tier (very cheap):
- $0.27 per million tokens (input)
- $0.27 per million tokens (output)

---

## 🔧 Troubleshooting

### **Error: "API key not found"**
```bash
# Make sure .env file is in project root
ls -la | grep .env

# Should show: .env

# Restart dev server
npm run dev
```

### **Error: "Invalid API key"**
- Check for extra spaces in `.env`
- Verify key starts with `gsk_`
- Generate new key in Groq Console

### **Error: "Rate limit exceeded"**
- Free tier: 30 requests/min
- Wait 1 minute and try again
- Or upgrade to paid tier

### **Error: "Model not found"**
- Check model name spelling
- Use one from the list above
- Default: `llama-3.3-70b-versatile`

---

## 🌐 For Production Deployment

### **Netlify**
1. Go to Site Settings → Environment Variables
2. Add:
   - Key: `VITE_GROQ_API_KEY`
   - Value: `gsk_your_key_here`

### **Vercel**
1. Project Settings → Environment Variables
2. Add same key/value as above
3. Redeploy

### **GitHub Pages**
⚠️ **Don't use** - Can't hide API keys securely
Use Netlify or Vercel instead!

---

## 🔒 Security Best Practices

### **DO:**
- ✅ Keep `.env` in `.gitignore`
- ✅ Use environment variables in production
- ✅ Rotate keys periodically
- ✅ Use different keys for dev/prod

### **DON'T:**
- ❌ Commit `.env` to Git
- ❌ Share keys publicly
- ❌ Hardcode keys in source code
- ❌ Use same key everywhere

---

## 📊 Monitor Usage

**Check your usage:**
1. Go to [Groq Console](https://console.groq.com)
2. Click "Usage" tab
3. See requests, tokens used
4. Monitor rate limits

---

## 💡 Pro Tips

### **Reduce API Calls:**
```javascript
// Cache responses
const [cachedLetters, setCachedLetters] = useState({});

// Before generating
if (cachedLetters[uniqueKey]) {
  return cachedLetters[uniqueKey];
}
```

### **Add Loading States:**
```javascript
// Better UX while waiting
setLoading(true);
// ... API call ...
setLoading(false);
```

### **Error Handling:**
```javascript
try {
  const response = await fetch(...);
  if (!response.ok) {
    throw new Error('API request failed');
  }
} catch (error) {
  showError('Failed to generate. Please try again!');
}
```

---

## 🎁 Why Groq is AMAZING for This App

1. **⚡ SUPER FAST** - Responses in milliseconds!
2. **💰 FREE** - Generous free tier
3. **🎨 CREATIVE** - Great at romantic content
4. **📈 SCALABLE** - Easy to upgrade
5. **🔧 SIMPLE** - Easy API, just like OpenAI

---

## 📞 Need Help?

- 📖 Groq Docs: [https://console.groq.com/docs](https://console.groq.com/docs)
- 💬 Groq Discord: [Join Community](https://discord.gg/groq)
- 🐛 Issues: Check browser console (F12)

---

## ✅ Quick Checklist

- [ ] Created Groq account
- [ ] Generated API key
- [ ] Created `.env` file
- [ ] Added API key to `.env`
- [ ] Chose model (llama-3.3-70b-versatile)
- [ ] Restarted dev server
- [ ] Tested generation
- [ ] Works! 🎉

---

**You're all set! Start generating beautiful romantic content! 💕**
