# Website Screenshot Generator

A modern, responsive Website Screenshot Generator built with Next.js 14, React 18+, Tailwind CSS, and ApiFlash API.

## 🚀 Features

- Modern glassmorphism UI design
- Dark/Light mode toggle
- Responsive design (mobile, tablet, desktop)
- URL validation and screenshot generation
- Download functionality for screenshots
- Screenshot history with session storage
- Loading states and error handling
- Demo mode for development

## 🛠 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **UI Library:** React 18+ with TypeScript
- **Styling:** Tailwind CSS + Custom Components
- **API:** ApiFlash.com
- **Icons:** Lucide React
- **Theme:** next-themes

## 📦 Installation

1. **Clone the repository:**
```bash
git clone https://github.com/thesumanshah/Screenshot-generator.git
cd screenshot-generator
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment variables:**
```bash
cp .env.local.example .env.local
```

4. **Add your ApiFlash API key to `.env.local`:**
```env
NEXT_PUBLIC_APIFLASH_ACCESS_KEY=your_apiflash_access_key_here
```

5. **Run the development server:**
```bash
npm run dev
```

6. **Open [http://localhost:3000](http://localhost:3000)**

## 🔑 API Setup

1. Sign up at [ApiFlash.com](https://apiflash.com/)
2. Get your free API key (100 screenshots/month)
3. Add the key to your `.env.local` file

## 🏗 Build & Deploy

```bash
npm run build
npm start
```

Deploy to Vercel, Netlify, or any Node.js hosting platform.

## 📁 Project Structure

```
screenshot-generator/
├── app/                    # Next.js app directory
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   └── *.tsx             # Main components
├── lib/                  # Utilities and API
├── public/               # Static assets
└── *.config.js          # Configuration files
```

## 📄 License

MIT License - see LICENSE file for details.
