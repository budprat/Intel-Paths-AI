# Intel Path Ways 🎓

An AI-powered adaptive learning platform designed to revolutionize personalized education through intelligent pathways, real-time analytics, and interactive tutoring.

## 📋 Overview

Intel Path Ways is a modern, intelligent learning management system that leverages AI technology to provide personalized learning experiences. The platform adapts to individual learning styles, tracks progress in real-time, and offers comprehensive analytics to help learners achieve their educational goals.

## ✨ Features

### 🎯 Core Features
- **Personalized Learning Paths** - Customized learning journeys across multiple disciplines including Advanced Mathematics, Data Science, and Web Development
- **AI-Powered Tutoring** - Interactive AI tutor providing real-time assistance and personalized guidance
- **Progress Tracking** - Comprehensive dashboard displaying learning metrics, completed lessons, and overall progress
- **Advanced Analytics** - Detailed insights into learning patterns, performance trends, and skill development
- **Interactive Assessments** - Adaptive assessments with real-time feedback and performance analysis
- **Achievement System** - Gamified learning experience with badges, streaks, and milestones

### 📊 Dashboard Features
- **Learning Statistics** - Overview of progress percentage, total learning time, completed lessons, and earned achievements
- **Active Learning Paths** - Visual representation of ongoing courses with progress bars and next lesson recommendations
- **Upcoming Events** - Calendar integration showing AI tutoring sessions, study groups, and assessments
- **Recent Achievements** - Display of earned badges and accomplishments

### 🧠 AI Tutor Features
- Personalized learning assistance
- Interactive Q&A support
- Concept explanation and clarification
- Adaptive difficulty adjustment
- Smart recommendations based on performance

### 📈 Analytics Features
- Learning pattern analysis
- Performance visualization with charts
- Time management insights
- Skill progression tracking
- Comparative analysis across subjects

## 🛠️ Technology Stack

### Frontend Framework
- **React 18.3** - Modern UI library with hooks and functional components
- **TypeScript 5.5** - Type-safe development with enhanced IDE support
- **Vite 5.4** - Next-generation frontend build tool for fast development

### UI Components & Styling
- **shadcn/ui** - High-quality, accessible React component library
- **Tailwind CSS 3.4** - Utility-first CSS framework for rapid UI development
- **Radix UI** - Unstyled, accessible component primitives
- **Lucide React** - Beautiful, consistent icon library

### State Management & Data
- **TanStack Query 5.56** - Powerful data synchronization and caching
- **React Hook Form 7.53** - Performant form management with validation
- **Zod 3.23** - TypeScript-first schema validation

### Routing & Navigation
- **React Router DOM 6.26** - Declarative routing for React applications

### Data Visualization
- **Recharts 2.12** - Composable charting library built on React components

### Additional Libraries
- **date-fns 3.6** - Modern JavaScript date utility library
- **class-variance-authority** - Type-safe CSS class composition
- **cmdk** - Command menu component
- **embla-carousel-react** - Lightweight carousel library
- **next-themes** - Theme management (light/dark mode)
- **sonner** - Toast notification system

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher) - [Install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
- **npm** or **yarn** package manager
- **Git** for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/budprat/intel-path-ways.git
   cd intel-path-ways
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   Navigate to http://localhost:5173
   ```

### Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Build for development environment
npm run build:dev

# Preview production build locally
npm run preview

# Run ESLint for code quality
npm run lint
```

## 📁 Project Structure

```
intel-path-ways/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── ui/             # shadcn/ui components
│   │   ├── Dashboard.tsx   # Learning dashboard component
│   │   ├── AITutor.tsx     # AI tutor interface
│   │   ├── Analytics.tsx   # Analytics visualization
│   │   ├── Hero.tsx        # Landing page hero section
│   │   └── Navigation.tsx  # Main navigation component
│   ├── pages/              # Page components
│   │   ├── Index.tsx       # Home page
│   │   ├── Lesson.tsx      # Individual lesson page
│   │   ├── Assessment.tsx  # Assessment/quiz page
│   │   └── NotFound.tsx    # 404 error page
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions and helpers
│   ├── App.tsx             # Main application component
│   ├── main.tsx            # Application entry point
│   └── index.css           # Global styles and Tailwind imports
├── public/                 # Static assets
├── components.json         # shadcn/ui configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite configuration
├── package.json            # Project dependencies and scripts
└── README.md              # Project documentation

```

## 🎨 Design System

The project uses a carefully crafted design system built on:

- **Color Scheme** - Customizable theme with support for light and dark modes
- **Typography** - Responsive font scaling and hierarchy
- **Spacing** - Consistent spacing scale based on Tailwind utilities
- **Components** - Accessible, composable UI components from shadcn/ui
- **Animations** - Smooth transitions and micro-interactions

## 🧪 Development Guidelines

### Code Style
- Follow TypeScript best practices
- Use functional components with hooks
- Implement proper TypeScript types and interfaces
- Maintain component modularity and reusability
- Follow ESLint rules for code quality

### Component Development
- Use shadcn/ui components as base building blocks
- Implement responsive design for all screen sizes
- Ensure accessibility (ARIA labels, keyboard navigation)
- Write self-documenting code with clear naming conventions

### State Management
- Use React hooks for local state
- Implement TanStack Query for server state
- Keep state as close to where it's used as possible

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Deployment Options

1. **Lovable Platform**
   - Navigate to your [Lovable Project](https://lovable.dev/projects/b7b3cf8c-d45c-4523-98d7-effbe9ecd0fe)
   - Click Share → Publish

2. **Vercel**
   ```bash
   npm install -g vercel
   vercel
   ```

3. **Netlify**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod
   ```

4. **Custom Server**
   - Build the project: `npm run build`
   - Serve the `dist/` directory with any static file server

### Custom Domain

To connect a custom domain:
1. Navigate to Project > Settings > Domains
2. Click Connect Domain
3. Follow the DNS configuration instructions
4. [Learn more about custom domains](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)

## 🔧 Configuration

### Environment Variables

When integrating external APIs or services, use environment variables:

1. Create a `.env` file in the root directory (never commit this file)
2. Add your variables with the `VITE_` prefix:
   ```env
   VITE_API_KEY=your_api_key_here
   VITE_API_URL=https://api.example.com
   ```
3. Access in your code:
   ```typescript
   const apiKey = import.meta.env.VITE_API_KEY;
   ```

### Tailwind Configuration

Customize the design system in `tailwind.config.ts`:
- Extend color palette
- Add custom animations
- Configure breakpoints
- Add custom utilities

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [TanStack Query Guide](https://tanstack.com/query/latest/docs/react/overview)

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
4. **Commit your changes**
   ```bash
   git commit -m "Add amazing feature"
   ```
5. **Push to your branch**
   ```bash
   git push origin feature/amazing-feature
   ```
6. **Open a Pull Request**

### Contribution Guidelines
- Write clear, concise commit messages
- Follow the existing code style
- Add comments for complex logic
- Update documentation as needed
- Test your changes thoroughly

## 🐛 Bug Reports & Feature Requests

If you encounter any issues or have suggestions:
- Open an issue on GitHub
- Provide detailed description and steps to reproduce
- Include screenshots if applicable
- Tag appropriately (bug, enhancement, question, etc.)

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with [Lovable](https://lovable.dev)
- UI components from [shadcn/ui](https://ui.shadcn.com)
- Icons from [Lucide](https://lucide.dev)
- Developed with ❤️ for better learning experiences

## 📧 Contact & Support

- **Project URL**: [https://lovable.dev/projects/b7b3cf8c-d45c-4523-98d7-effbe9ecd0fe](https://lovable.dev/projects/b7b3cf8c-d45c-4523-98d7-effbe9ecd0fe)
- **Repository**: [https://github.com/budprat/intel-path-ways](https://github.com/budprat/intel-path-ways)

---

**Made with 💡 Intel Path Ways - Empowering learners through intelligent education**
