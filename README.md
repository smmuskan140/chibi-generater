# Chibi Generator 🎨

A modern web application that generates cute chibi avatars from your photos with full customization options.

## Features

- 📸 **Image Upload**: Upload your photo to generate a chibi version
- 🎨 **Customization**: Customize hair style, hair color, clothes, eye style, and skin tone
- 💾 **Download**: Download your generated chibi avatar
- 🎯 **Modern UI**: Clean, intuitive interface inspired by modern educational platforms

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd chibi-generator
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
chibi-generator/
├── app/
│   ├── api/
│   │   └── generate-chibi/
│   │       └── route.ts          # API endpoint for chibi generation
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Main page component
│   └── globals.css               # Global styles
├── components/
│   ├── ChibiLogo.tsx             # Chibi logo component
│   ├── ChibiCustomizer.tsx       # Customization panel
│   ├── ChibiPreview.tsx          # Preview component
│   ├── ImageUpload.tsx           # Image upload component
│   └── Sidebar.tsx               # Sidebar navigation
├── package.json
└── README.md
```

## AI Integration

The app is currently set up with a placeholder API endpoint. To enable actual chibi generation, you'll need to integrate with an AI service:

### Option 1: Replicate API (Recommended)

1. Sign up at [Replicate](https://replicate.com)
2. Get your API token
3. Create a `.env.local` file:
```env
REPLICATE_API_TOKEN=your_token_here
```
4. Update `app/api/generate-chibi/route.ts` with the actual API calls

### Option 2: Custom ML Model

Deploy your own chibi generation model and update the API route accordingly.

### Option 3: Image-to-Image Service

Use services like Stability AI, Midjourney API, or similar for image transformation.

## Customization Options

- **Hair Styles**: Short, Long, Ponytail, Twintails, Bob, Curly
- **Hair Colors**: 12 preset colors including pink, blonde, black, and more
- **Clothes Styles**: Casual, Dress, Formal, Sporty, Cute, Elegant
- **Clothes Colors**: Same 12 color palette
- **Eye Styles**: Round, Almond, Big, Narrow
- **Skin Tones**: 6 different skin tone options

## Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables if using AI services
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## License

MIT License - feel free to use this project for your own purposes!

## Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## Future Enhancements

- [ ] Real-time preview while customizing
- [ ] Multiple chibi poses/expressions
- [ ] Background customization
- [ ] Export in different formats (SVG, PDF)
- [ ] Sharing functionality
- [ ] Chibi gallery/collection
- [ ] Animation support
