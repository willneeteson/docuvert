# Docuvert

A modern SaaS platform for PDF-to-web conversion, focused on handling large, complex documents efficiently. Docuvert prioritizes structure preservation, performance, accessibility, and scalable navigation for long-form content.

## Features

### Core Functionality
- **Structure Preservation**: Maintains document hierarchy, headings, lists, and formatting
- **Performance Optimized**: Lazy loading and virtualization for large documents
- **Accessibility First**: Full keyboard navigation, ARIA labels, and screen reader support
- **Notion-like UI**: Clean, modern interface inspired by Notion
- **Scalable Navigation**: Sidebar with document outline and quick page navigation
- **Search Functionality**: Full-text search with highlighting
- **Responsive Design**: Works seamlessly across devices

### SaaS Features
- **User Authentication**: Sign up, sign in, and account management
- **Dashboard**: Document management and overview
- **Multiple Pricing Tiers**: Free, Pro, and Enterprise plans
- **User Settings**: Profile, notifications, security, and billing management
- **Marketing Pages**: Landing page, features, pricing, and about pages

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **PDF Processing**: pdf.js
- **TypeScript**: Full type safety

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Pages & Routes

- `/` - Landing page with hero, features, and CTA
- `/features` - Detailed features page
- `/pricing` - Pricing plans (Free, Pro, Enterprise)
- `/about` - About page with company values
- `/sign-in` - User sign in page
- `/sign-up` - User registration page
- `/dashboard` - User dashboard for document management
- `/settings` - User settings (profile, notifications, security, billing)
- `/viewer` - PDF viewer and conversion interface

## Usage

1. **Sign Up**: Create an account or use the free tier
2. **Upload PDF**: Navigate to viewer and drag & drop or browse to select a PDF file
3. **Processing**: The document is parsed and structured automatically
4. **Navigate**: Use the sidebar to jump to sections or scroll through pages
5. **Search**: Use the search bar to find specific content
6. **Manage**: Access your documents from the dashboard
7. **Keyboard Shortcuts**:
   - `Ctrl/Cmd + ↓`: Next page
   - `Ctrl/Cmd + ↑`: Previous page

## Architecture

### Components

**Core Components:**
- `PDFUpload`: Handles file upload and processing
- `PDFViewer`: Main document viewer with search and navigation
- `DocumentSidebar`: Navigation sidebar with document outline
- `LazyPage`: Performance optimization for large documents

**UI Components:**
- `Navbar`: Main navigation with authentication state
- `Footer`: Site footer with links and information

### API Routes

- `/api/upload`: Processes PDF files and extracts structure

### Libraries

- `lib/pdf-processor.ts`: Core PDF parsing and structure extraction
- `lib/types.ts`: TypeScript type definitions

## Performance Optimizations

- **Lazy Loading**: Pages load only when visible in viewport
- **Virtualization**: Efficient rendering of large document lists
- **Debounced Search**: Optimized search performance
- **Memoization**: Cached computations for repeated operations

## Accessibility

- Full keyboard navigation support
- ARIA labels and roles throughout
- Screen reader friendly
- Focus management
- Semantic HTML structure

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
