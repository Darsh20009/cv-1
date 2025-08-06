# Sales Professional Portfolio Website

## Overview

This is a modern, full-stack portfolio website built for Hamad Majed Bin Mohammed Shubaili, a sales and marketing representative specializing in electronics and customer service. The application features a responsive, multilingual design (Arabic, English, Hindi, French) with dark/light theme support, interactive sections showcasing professional skills and sales experience, and multiple creative resume formats for comprehensive professional presentation.

The website serves as a professional showcase highlighting expertise in sales, customer relationships, and business development, with emphasis on Saudi Arabian market experience and Arabic-first design. Features include creative animated resume downloads, multilingual support, and sales-focused content optimization.

## User Preferences

Preferred communication style: Simple, everyday language.
Contact form integration: Messages should be sent directly to WhatsApp (+966597290951) instead of email
Email contact: mjmjh1121@gmail.com for professional inquiries
Default language: Arabic (with RTL support)
Location: Muwaiya Bin Abi Sufyan Road, Riyadh 15888, Saudi Arabia
Professional focus: Sales achievements, customer service excellence, and business growth

## Latest Updates (August 2025)

✅ Completed multilingual portfolio website transformation from Youssef Darwish to Hamad Majed Bin Mohammed Shubaili
✅ Full multilingual support (Arabic, English, Hindi, French) with proper RTL/LTR handling
✅ Created advanced creative HTML/CSS resume with sophisticated design and interactive elements
✅ Added multilingual creative resume (hamad-multilingual-resume.html) with language selector
✅ Enhanced sales and marketing focused content across all languages
✅ Vercel deployment configuration added (vercel.json, .vercelignore)
✅ Server routes updated to serve multiple resume versions
✅ Resume section redesigned with sales-focused statistics and achievements

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Styling**: Tailwind CSS with custom CSS variables for theming, shadcn/ui component library for consistent UI components
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management, React Context for theme and language preferences
- **Internationalization**: Custom language provider supporting English, Arabic, Hindi, and French with RTL support for Arabic
- **UI Components**: Extensive use of Radix UI primitives through shadcn/ui for accessibility and consistency

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **API Design**: RESTful API endpoints following conventional HTTP methods
- **Development Server**: Vite integration for hot module replacement and fast development builds
- **Build Process**: esbuild for production builds with platform-specific optimizations

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for database migrations and schema synchronization
- **Connection**: Neon Database serverless PostgreSQL for scalable cloud database hosting
- **Session Storage**: connect-pg-simple for PostgreSQL-backed session management
- **Validation**: Zod schemas for runtime type validation and API request/response validation

### Theming and Styling
- **Design System**: Custom CSS variables for consistent theming across light and dark modes
- **Component Variants**: Class-variance-authority for systematic component styling variations
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities
- **Animations**: Custom CSS animations and Tailwind animation utilities for enhanced user experience

### Form Handling and Validation
- **Forms**: React Hook Form with Hookform resolvers for efficient form state management
- **Validation**: Zod schemas integrated with Drizzle for consistent validation across client and server
- **User Feedback**: Toast notifications for form submission feedback and error handling

## External Dependencies

### Database and ORM
- **Neon Database**: Serverless PostgreSQL hosting with automatic scaling
- **Drizzle ORM**: Type-safe database operations with migration support
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### UI and Styling
- **Radix UI**: Comprehensive set of accessible UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Lucide React**: Feather-inspired icon library for consistent iconography
- **React Icons**: Additional icon libraries for brand and social media icons

### Development and Build Tools
- **Vite**: Fast build tool with hot module replacement for development
- **esbuild**: Fast JavaScript bundler for production builds
- **TypeScript**: Static type checking for improved code quality
- **Replit Plugins**: Development environment integration for Replit platform

### Utility Libraries
- **clsx & tailwind-merge**: Conditional CSS class management
- **date-fns**: Modern date utility library for date formatting and manipulation
- **nanoid**: Secure URL-friendly unique ID generation
- **Wouter**: Minimalist routing library for React applications

### Development Dependencies
- **TanStack Query**: Powerful data synchronization for server state management
- **React Hook Form**: Performant forms with easy validation
- **Embla Carousel**: Touch-friendly carousel component for project showcases