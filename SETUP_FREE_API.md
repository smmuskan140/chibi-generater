# Setting Up FREE API for Chibi Generation

I've set up multiple free API options for you. Choose the easiest one!

## Option 1: DeepAI (EASIEST - No Sign Up Required)

DeepAI has a free tier that works immediately!

1. **Get a free API key:**
   - Go to: https://deepai.org/api-key
   - Sign up (free, takes 30 seconds)
   - Copy your API key

2. **Add to `.env.local` file** (create it in your project root if it doesn't exist):
   ```
   DEEPAI_API_KEY=your_deepai_key_here
   ```

3. **That's it!** The app will automatically use DeepAI for chibi generation.

**Free tier limits:** ~5-10 requests per day, which should be enough for testing!

---

## Option 2: Hugging Face (Better Quality - Free)

Hugging Face offers free API access with better quality results.

1. **Get a free API token:**
   - Go to: https://huggingface.co/settings/tokens
   - Sign up (free account)
   - Click "New token"
   - Name it "chibi-generator"
   - Copy the token

2. **Add to `.env.local` file:**
   ```
   HUGGINGFACE_API_TOKEN=your_hf_token_here
   ```

3. **Restart your dev server:**
   ```bash
   # Stop current server (Ctrl+C)
   npm.cmd run dev
   ```

**Free tier:** Generous free usage for personal projects!

---

## Option 3: Keep Using Fallback (No Setup)

If you don't want to set up an API right now, the app will use a canvas-based fallback that:
- Applies drawing-style filters
- Creates chibi proportions
- Works without any API setup

**Just use the app as-is!** The fallback still creates cute chibis.

---

## Quick Setup Steps

1. **Choose an option** (I recommend DeepAI for easiest setup)

2. **Create `.env.local` file** in your project root:
   ```
   DEEPAI_API_KEY=your_key_here
   # OR
   HUGGINGFACE_API_TOKEN=your_token_here
   ```

3. **Restart your dev server:**
   ```bash
   npm.cmd run dev
   ```

4. **Test it!** Upload a photo and generate a chibi.

---

## Recommended: DeepAI Setup

1. Visit: https://deepai.org/api-key
2. Sign up (free)
3. Copy your API key
4. Create `.env.local` with:
   ```
   DEEPAI_API_KEY=paste_your_key_here
   ```
5. Restart server
6. Done! 🎉

---

## Troubleshooting

**API not working?**
- Make sure `.env.local` is in the project root (same folder as `package.json`)
- Restart your dev server after adding the key
- Check the browser console for errors

**Still using fallback?**
- That's okay! The fallback still works and creates chibis
- The APIs are optional enhancements

**Need more requests?**
- DeepAI: Upgrade to paid ($5/month)
- Hugging Face: Free tier is generous for personal use

---

The app will automatically try APIs in this order:
1. Hugging Face (if token provided)
2. DeepAI (if key provided)
3. Fallback (always works)

You're all set! 🎨
