# FlowBIT Map 🗺️

A high-performance, production-ready geospatial map application with interactive drawing tools and real-time geocoding.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![React](https://img.shields.io/badge/React-18.2-61dafb.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178c6.svg)

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Run tests
npm run test
```

Visit `http://localhost:5173` to see the application.

## ✨ Features

- 🗺️ **Interactive Map** - High-performance WebGL rendering with MapLibre GL
- ✏️ **Drawing Tools** - Create polygons, lines, and points
- 💾 **Auto-Save** - Drawings persist in LocalStorage
- 🔍 **Geocoding** - Search locations with OpenStreetMap Nominatim
- 🎨 **Modern UI** - Glassmorphism design with Tailwind CSS
- 📱 **Responsive** - Works on desktop, tablet, and mobile
- 🧪 **Tested** - End-to-end tests with Playwright

## 📚 Documentation

For complete documentation, see **[DOCUMENTATION.md](./DOCUMENTATION.md)**

### Quick Links
- [Setup Instructions](./DOCUMENTATION.md#setup-instructions)
- [Architecture Overview](./DOCUMENTATION.md#architecture--state-management)
- [Component Documentation](./DOCUMENTATION.md#component-documentation)
- [API Documentation](./DOCUMENTATION.md#api-documentation)
- [Testing Guide](./DOCUMENTATION.md#testing)
- [Deployment Guide](./DOCUMENTATION.md#deployment)

## 🏗️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | React 18.2 + TypeScript 5.3 |
| **Build Tool** | Vite 5.1 |
| **Map Library** | MapLibre GL JS 4.0 |
| **State Management** | Zustand 4.5 |
| **Styling** | Tailwind CSS 3.4 |
| **Drawing** | Mapbox GL Draw 1.4 |
| **Testing** | Playwright 1.41 |
| **Icons** | Lucide React |

## 📁 Project Structure

```
flowbit-map-challenge/
├── FrontEnd/
│   ├── src/
│   │   ├── app/              # Application entry point
│   │   ├── features/         # Feature modules
│   │   │   ├── layout/       # UI layout components
│   │   │   └── map/          # Map components & logic
│   │   └── styles/           # Global styles
│   └── TEST/                 # Test files
├── dist/                     # Production build
├── DOCUMENTATION.md          # Complete documentation
└── README.md                 # This file
```

## 🎯 Key Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run test` | Run Playwright tests |

## 🌐 Environment Variables

No environment variables required for basic usage. The app uses public APIs:
- **WMS**: NRW DOP (North Rhine-Westphalia aerial imagery)
- **Geocoding**: Nominatim (OpenStreetMap)

For custom configurations, see [Environment Setup](./DOCUMENTATION.md#environment-variables).

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run in headed mode (see browser)
npx playwright test --headed

# Debug mode
npx playwright test --debug
```

## 📦 Deployment

### Quick Deploy to Vercel
```bash
npm i -g vercel
vercel
```

### Quick Deploy to Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod
```

For detailed deployment instructions, see [Deployment Guide](./DOCUMENTATION.md#deployment).

## 🏛️ Architecture Highlights

### State Management
- **Zustand** for lightweight, performant state
- Two stores: `ui-store` (UI state) and `map-store` (map instances)

### Performance
- **WebGL Rendering** - Hardware-accelerated graphics
- **Code Splitting** - Automatic chunk optimization
- **Debounced Search** - Reduced API calls
- **LocalStorage Caching** - Persistent data

### Design System
- **Glassmorphism** - Modern frosted glass effects
- **Custom Colors** - Brand and neutral palettes
- **Animations** - Smooth transitions and micro-interactions

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🔗 Links

- **Repository**: [github.com/WhiteHacker000/FlowBIT_Map](https://github.com/WhiteHacker000/FlowBIT_Map)
- **Documentation**: [DOCUMENTATION.md](./DOCUMENTATION.md)
- **Issues**: [GitHub Issues](https://github.com/WhiteHacker000/FlowBIT_Map/issues)

## 🙏 Acknowledgments

- **MapLibre GL JS** - Open-source map rendering
- **OpenStreetMap** - Map data and geocoding
- **NRW Geobasis** - WMS aerial imagery
- **Tailwind CSS** - Utility-first CSS framework

---

**Built with ❤️ using React, TypeScript, and MapLibre GL**

*Last Updated: November 29, 2025*
