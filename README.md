# duPont Manual Speech & Debate

A modern, responsive website for the duPont Manual Speech & Debate team built with Next.js 15, React 19, and Tailwind CSS.

## Features

- 🎨 Modern, responsive design with dark theme
- ⚡ Built with Next.js 15 and React 19
- 🎭 Support for multiple debate formats (LD, PF, Congress, Speech)
- 📱 Mobile-first responsive design
- 🔒 Security headers and best practices
- 🚀 Optimized for Vercel deployment
- 🖼️ Image optimization with Next.js Image component
- 🎯 SEO optimized with sitemap and robots.txt

## Getting Started

### Prerequisites

- Node.js 18.17.0 or higher
- npm 9.0.0 or higher

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd duPontManualDebate
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

4. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run type-check` - Run TypeScript type checking

## Deployment

### Vercel (Recommended)

1. Push your code to a Git repository
2. Connect your repository to [Vercel](https://vercel.com)
3. Configure environment variables in Vercel dashboard
4. Deploy automatically on every push to main branch

### Manual Deployment

1. Build the application:
```bash
npm run build
```

2. Start the production server:
```bash
npm run start
```

## Environment Variables

Create a `.env.local` file with the following variables:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here
NODE_ENV=development
```

For production, set these in your deployment platform's environment variables section.

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── ld/                # Lincoln-Douglas debate pages
│   ├── pf/                # Public Forum debate pages
│   ├── congress/          # Congressional debate pages
│   ├── speech/            # Speech event pages
│   ├── events/            # Events and calendar
│   ├── contact/           # Contact page
│   ├── join/              # Join the team page
│   ├── results/           # Tournament results
│   ├── resources/         # Resources and materials
│   ├── portal/            # Member portal
│   ├── login/             # Authentication
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── globals.css        # Global styles
│   ├── providers.tsx      # Context providers
│   ├── error.tsx          # Error boundary
│   ├── not-found.tsx      # 404 page
│   └── sitemap.ts         # SEO sitemap
├── components/            # Reusable components
└── lib/                   # Utility functions
```

## Technologies Used

- **Framework**: Next.js 15
- **Runtime**: React 19
- **Styling**: Tailwind CSS 4
- **Authentication**: NextAuth.js
- **3D Graphics**: Three.js
- **TypeScript**: Full type safety
- **Deployment**: Vercel

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is private and proprietary to duPont Manual High School Speech & Debate Team.

## Support

For questions or support, please contact the team through the contact page or reach out to the development team.
