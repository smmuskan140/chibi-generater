# API Setup for Chibi Generation

The app currently uses a fallback canvas-based chibi generator. To enable **true AI-powered chibi conversion** (where photos are converted to actual drawings/cartoons), you need to integrate an AI API.

## Recommended Options

### Option 1: Replicate API (Recommended)

Replicate has excellent anime/chibi style models:

1. **Sign up at [Replicate](https://replicate.com)**
2. **Get your API token** from [replicate.com/account/api-tokens](https://replicate.com/account/api-tokens)
3. **Add to `.env.local`**:
   ```
   REPLICATE_API_TOKEN=your_token_here
   ```

4. **Recommended Models:**
   - `prompthero/openjourney-v4` - Good for chibi/anime style
   - `lucataco/anime-gan` - Anime style conversion
   - `fofr/any-to-anime` - Photo to anime conversion
   - Custom anime/chibi models available on Replicate

5. **Update `app/api/generate-chibi/route.ts`** with your model version

### Option 2: Stability AI

1. **Sign up at [Stability AI](https://platform.stability.ai)**
2. **Get API key**
3. **Add to `.env.local`**:
   ```
   STABILITY_API_KEY=your_key_here
   ```

### Option 3: Free Alternatives

- **DeepAI CartoonGAN API**: Free tier available
- **Hugging Face Inference API**: Some free anime models
- **RunPod/Auto1111**: Self-hosted Stable Diffusion

## Current Behavior

Without API configuration, the app uses a **fallback canvas-based generator** that:
- Applies filters to create a cartoon-like effect
- Uses the photo but with drawing-style filters
- Creates chibi proportions and cartoon elements

## Next Steps

1. Choose an API provider (Replicate recommended)
2. Get your API token/key
3. Add it to `.env.local`
4. Uncomment and configure the API code in `app/api/generate-chibi/route.ts`
5. Replace the model version ID with your chosen model
6. Test the generation!

The app is ready to use APIs - just needs your credentials!
