# 📊 ETF Holdings Analyzer

A modern, full-stack web application for analyzing ETF holdings by sector allocation, geographic distribution, and top company positions. Built with Next.js 14, TypeScript, and the latest UI/UX frameworks.

![ETF Holdings Analyzer](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=for-the-badge&logo=tailwindcss)

## ✨ Features

- 🔍 **Real-time ETF Search** - Search any ETF by ticker symbol
- 📈 **Sector Allocation** - Interactive pie charts showing sector distribution
- 🌍 **Geographic Distribution** - Bar charts displaying country weightings
- 🏆 **Top Holdings** - Detailed table of top 5 holdings with weights and values
- 🎨 **Modern UI/UX** - Built with Shadcn UI and Radix UI primitives
- 🌓 **Dark Mode** - Full dark mode support with system preference detection
- ⚡ **Performance Optimized** - Server-side caching and TanStack Query for optimal data fetching
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- 🛡️ **Type-Safe** - End-to-end TypeScript with Zod validation

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Shadcn UI + Radix UI
- **Charts**: Recharts
- **State Management**: TanStack Query (React Query)
- **Validation**: Zod
- **Icons**: Lucide React

### Backend
- **API Routes**: Next.js API Routes
- **Data Source**: Financial Modeling Prep API
- **Caching**: In-memory caching with TTL
- **Validation**: Zod schemas

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm
- Financial Modeling Prep API key (free tier available)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd etf-data
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:
   ```bash
   cp .env.local.example .env.local
   ```

   Then add your Financial Modeling Prep API key:
   ```env
   FMP_API_KEY=your_api_key_here
   ```

   Get your free API key at: https://site.financialmodelingprep.com/developer/docs

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
etf-data/
├── app/
│   ├── api/
│   │   └── etf/
│   │       ├── holdings/route.ts    # Holdings API endpoint
│   │       ├── sectors/route.ts     # Sectors API endpoint
│   │       └── geography/route.ts   # Geography API endpoint
│   ├── layout.tsx                   # Root layout with providers
│   ├── page.tsx                     # Main dashboard page
│   └── globals.css                  # Global styles
├── components/
│   ├── ui/                          # Shadcn UI components
│   ├── etf-search.tsx               # ETF search component
│   ├── sector-chart.tsx             # Sector visualization
│   ├── geography-chart.tsx          # Geography visualization
│   ├── holdings-table.tsx           # Holdings table
│   ├── error-display.tsx            # Error handling
│   ├── theme-provider.tsx           # Theme context
│   └── query-provider.tsx           # React Query provider
├── lib/
│   ├── utils.ts                     # Utility functions
│   ├── api-client.ts                # API client
│   └── cache.ts                     # Cache management
├── types/
│   └── etf.ts                       # TypeScript types and Zod schemas
└── public/                          # Static assets
```

## 🎯 Usage

1. **Search for an ETF**: Enter a ticker symbol (e.g., SPY, QQQ, VTI) in the search bar
2. **View Analytics**:
   - Sector allocation pie chart
   - Geographic distribution bar chart
   - Top 5 holdings with detailed metrics
3. **Toggle Dark Mode**: Click the theme toggle in the header
4. **Try Popular ETFs**: Click any of the suggested tickers for quick access

## 🔧 API Endpoints

### Holdings
```
GET /api/etf/holdings?ticker=SPY
```

### Sector Weightings
```
GET /api/etf/sectors?ticker=SPY
```

### Geographic Distribution
```
GET /api/etf/geography?ticker=SPY
```

## 📊 Data Source

This application uses the [Financial Modeling Prep API](https://financialmodelingprep.com) for ETF data:
- **Free Tier**: 500MB bandwidth/month
- **Endpoints Used**:
  - `/v3/etf-holder/{symbol}` - ETF holdings
  - `/v3/etf-sector-weightings/{symbol}` - Sector allocation
  - `/v3/etf-country-weightings/{symbol}` - Geographic distribution

## 🎨 Design Philosophy

- **Mobile-First**: Designed primarily for mobile, scales beautifully to desktop
- **Accessibility**: Built with Radix UI primitives for full accessibility
- **Performance**: Server-side caching, optimized rendering, and minimal client-side JavaScript
- **User Experience**: Loading states, error handling, and responsive feedback

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add your `FMP_API_KEY` environment variable
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Other Platforms

This is a standard Next.js application and can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## 🔒 Security

- API keys are stored in environment variables
- API routes act as a proxy to hide keys from the client
- Input validation with Zod schemas
- Rate limiting through API caching

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Shadcn UI](https://ui.shadcn.com/) - Beautiful UI components
- [Radix UI](https://www.radix-ui.com/) - Accessible component primitives
- [Financial Modeling Prep](https://financialmodelingprep.com/) - ETF data provider
- [TanStack Query](https://tanstack.com/query) - Powerful data synchronization
- [Recharts](https://recharts.org/) - Composable charting library

## 📞 Support

If you have any questions or run into issues, please open an issue on GitHub.

---

Built with ❤️ using modern web technologies
