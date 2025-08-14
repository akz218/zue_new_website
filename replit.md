# Overview

FLIP is a modern Chinese-language lifestyle magazine website that showcases articles about fashion, culture, and urban living. The project is a frontend-focused web application that displays curated content in a magazine-style layout with a featured article section and grid-based article listing. The site targets Chinese-speaking audiences and focuses on topics like city exploration, minimalism, coffee culture, digital art, and sustainable fashion.

# User Preferences

Preferred communication style: Simple, everyday language.
Updated design preference: Central card layout with "蔡簡古" title, table of contents structure, and mobile-optimized full-height display.

# System Architecture

## Frontend Architecture
The application follows a traditional client-side architecture with vanilla JavaScript, HTML, and CSS:

- **Static HTML Structure**: Single-page application with semantic HTML structure including header navigation, main content areas, and footer
- **CSS-based Styling**: Custom CSS with Google Fonts integration (Noto Sans TC) for Chinese typography, responsive design principles, and magazine-style layout
- **Vanilla JavaScript**: Class-based JavaScript architecture with a `MagazineApp` class that handles data loading, content rendering, and user interactions
- **Responsive Design**: Mobile-first approach with container-based layout system

## Data Management
- **JSON-based Content**: Articles stored in a static `articles.json` file containing structured data (id, title, description, image URLs, category, author, date, reading time)
- **Client-side Data Loading**: Asynchronous fetch API calls to load article data with error handling and loading states
- **Dynamic Content Rendering**: JavaScript-driven DOM manipulation to create featured articles and article grid layouts

## Content Structure
The application organizes content into:
- **Featured Article Section**: Prominently displays the primary article with large imagery
- **Article Grid**: Secondary articles displayed in a responsive grid layout
- **Categories**: Articles organized by topics (城市生活, 生活風格, 美食, 藝術, 時尚)

## Design Patterns
- **Component-based Rendering**: Modular JavaScript methods for rendering different UI sections
- **Error Handling**: Comprehensive try-catch blocks with user-friendly error messages
- **Progressive Enhancement**: Graceful degradation with loading states and empty state handling

# External Dependencies

## Third-party Services
- **Unsplash Images**: All article images sourced from Unsplash CDN for high-quality photography
- **Google Fonts**: Noto Sans TC font family for proper Chinese character rendering and typography

## Browser APIs
- **Fetch API**: For asynchronous data loading from JSON files
- **DOM API**: For dynamic content manipulation and rendering

The application is designed as a static website that can be hosted on any web server without backend requirements, making it suitable for platforms like GitHub Pages, Netlify, or similar static hosting services.