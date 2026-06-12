# 🎓 EduGen AI

> AI-Powered Educational Content Generator for Teachers

[![IBM AI Builders Challenge](https://img.shields.io/badge/IBM-AI%20Builders%20Challenge-blue)](https://ibm.com)
[![React](https://img.shields.io/badge/React-19.2.6-61dafb)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8)](https://tailwindcss.com/)
[![Gemini API](https://img.shields.io/badge/Google-Gemini%20API-4285f4)](https://ai.google.dev/)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000)](https://vercel.com)

## 📋 Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Solution](#solution)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Documentation](#documentation)
- [IBM AI Builders Challenge](#ibm-ai-builders-challenge)
- [Contributing](#contributing)
- [License](#license)

## 🌟 Overview

**EduGen AI** is an innovative AI-powered creative assistant designed specifically for educators. It leverages Google's Gemini API to automatically generate comprehensive lesson plans, engaging quizzes, and interactive worksheets from simple topic inputs or uploaded chapter PDFs.

Built for the **IBM AI Builders Challenge 2026** under the theme "Reimagine Creative Industries with AI," EduGen AI transforms the way teachers create educational content, saving hours of preparation time while maintaining high-quality, pedagogically sound materials.

## 🎯 Problem Statement

Teachers spend an average of **5-10 hours per week** creating:
- Detailed lesson plans with objectives, activities, and assessments
- Quizzes with varied question types and answer keys
- Worksheets with practice problems and exercises
- Homework assignments and classroom activities

This time-consuming process takes away from what matters most: **teaching and engaging with students**.

## 💡 Solution

EduGen AI automates the content creation process by:

1. **Intelligent Generation**: Uses Google Gemini AI to create comprehensive, grade-appropriate educational content
2. **Customization**: Allows teachers to specify grade level, subject, duration, and topic
3. **Professional Quality**: Generates pedagogically sound content with proper structure and formatting
4. **Easy Export**: One-click PDF export for printing and distribution
5. **Time Savings**: Reduces content creation time from hours to minutes

## ✨ Features

### Core Features (MVP)

- 📚 **Lesson Plan Generator**
  - Learning objectives (knowledge, skills, attitudes)
  - Detailed activities with timing
  - Assessment strategies (formative & summative)
  - Differentiation approaches
  - Required materials and resources

- ❓ **Quiz Generator**
  - Multiple choice questions
  - True/False questions
  - Short answer questions
  - Complete answer key with explanations
  - Customizable difficulty levels

- 📝 **Worksheet Generator**
  - Practice problems
  - Fill-in-the-blank exercises
  - Matching activities
  - Critical thinking questions
  - Answer key included

- 📄 **PDF Export**
  - Professional formatting
  - Print-ready documents
  - One-click download

- 📱 **Responsive Design**
  - Mobile-friendly interface
  - Tablet optimized
  - Desktop experience

### Optional Features (If Time Allows)

- 📤 PDF upload and text extraction
- 🎨 Classroom activities generator
- 📖 Homework assignments generator
- 💾 localStorage history for session persistence

## 🛠️ Tech Stack

| Category | Technology | Purpose |
|----------|-----------|---------|
| **Frontend** | React 19.2.6 | UI framework |
| **Styling** | Tailwind CSS | Utility-first CSS |
| **Build Tool** | Vite 8.0.12 | Fast development & builds |
| **AI Engine** | Google Gemini API | Content generation |
| **PDF Export** | jsPDF + html2canvas | Document generation |
| **Hosting** | Vercel | Deployment & CDN |
| **Version Control** | Git/GitHub | Source code management |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Google Gemini API key ([Get one here](https://ai.google.dev/))
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/edugen-ai.git
   cd edugen-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```bash
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   VITE_APP_NAME=EduGen AI
   VITE_APP_VERSION=1.0.0
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
npm run preview
```

## 📖 Usage

### Generating a Lesson Plan

1. Navigate to the **Lesson Plans** section
2. Fill in the form:
   - **Topic**: e.g., "Photosynthesis"
   - **Grade Level**: Select from K-12
   - **Subject**: Choose the subject area
   - **Duration**: Select class duration (30-90 minutes)
3. Click **Generate Content**
4. Wait for AI to generate your lesson plan (5-10 seconds)
5. Review the generated content
6. Click **Export as PDF** to download

### Generating a Quiz

1. Navigate to the **Quizzes** section
2. Fill in the form with topic and parameters
3. Click **Generate Content**
4. Review the quiz with answer key
5. Export as PDF for printing

### Generating a Worksheet

1. Navigate to the **Worksheets** section
2. Fill in the form with topic and parameters
3. Click **Generate Content**
4. Review the worksheet and answer key
5. Export as PDF for distribution

## 📁 Project Structure

```
edugen-ai/
├── src/
│   ├── components/
│   │   ├── layout/          # Layout components
│   │   ├── generators/      # Content generators
│   │   ├── forms/           # Form components
│   │   ├── display/         # Content display
│   │   ├── ui/              # Reusable UI components
│   │   └── export/          # Export functionality
│   ├── services/
│   │   ├── gemini.js        # Gemini API client
│   │   ├── prompts.js       # Prompt templates
│   │   ├── contentParser.js # Response parsing
│   │   └── pdfExport.js     # PDF generation
│   ├── hooks/               # Custom React hooks
│   ├── context/             # React Context
│   ├── utils/               # Utility functions
│   └── styles/              # Custom styles
├── docs/                    # Documentation
│   ├── ARCHITECTURE.md      # System architecture
│   ├── FOLDER_STRUCTURE.md  # Detailed folder structure
│   ├── COMPONENTS.md        # Component breakdown
│   ├── ROADMAP.md          # Development roadmap
│   └── VISUAL_SUMMARY.md   # Visual diagrams
├── public/                  # Static assets
└── README.md               # This file
```

## 📚 Documentation

Comprehensive documentation is available in the [`docs/`](docs/) directory:

- **[Architecture](docs/ARCHITECTURE.md)** - System design and architecture
- **[Folder Structure](docs/FOLDER_STRUCTURE.md)** - Detailed project organization
- **[Components](docs/COMPONENTS.md)** - Component breakdown and specifications
- **[Roadmap](docs/ROADMAP.md)** - Development timeline and phases
- **[Visual Summary](docs/VISUAL_SUMMARY.md)** - Diagrams and visual guides

## 🏆 IBM AI Builders Challenge

### Challenge Theme
**Reimagine Creative Industries with AI**

### How EduGen AI Addresses the Theme

EduGen AI reimagines the **education industry** by:

1. **Automating Creative Work**: Transforms the creative process of lesson planning into an AI-assisted workflow
2. **Enhancing Creativity**: Frees teachers to focus on creative teaching methods rather than administrative tasks
3. **Democratizing Quality**: Makes high-quality educational content accessible to all teachers
4. **Scaling Impact**: Enables teachers to create more content in less time, reaching more students

### Innovation Highlights

- **AI-Powered Creativity**: Uses Gemini's advanced language model for pedagogically sound content
- **User-Centric Design**: Built specifically for teachers' workflows and needs
- **Practical Impact**: Solves a real problem faced by millions of educators worldwide
- **Scalable Solution**: Cloud-based architecture ready for widespread adoption

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style
- Write clear commit messages
- Add comments for complex logic
- Test your changes thoroughly
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

**Developer**: [Your Name]
**Project**: IBM AI Builders Challenge 2026
**Contact**: [Your Email]

## 🙏 Acknowledgments

- **IBM** for hosting the AI Builders Challenge
- **Google** for the Gemini API
- **React Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **Vercel** for seamless deployment
- **Teachers everywhere** who inspired this project

## 📞 Support

For questions, issues, or feedback:

- **GitHub Issues**: [Create an issue](https://github.com/yourusername/edugen-ai/issues)
- **Email**: your.email@example.com
- **Twitter**: [@yourhandle](https://twitter.com/yourhandle)

## 🗺️ Roadmap

### Current Version (v1.0.0 - MVP)
- ✅ Lesson Plan Generator
- ✅ Quiz Generator
- ✅ Worksheet Generator
- ✅ PDF Export
- ✅ Responsive UI

### Future Enhancements (v2.0.0)
- 🔄 PDF upload and text extraction
- 🔄 User authentication
- 🔄 Content history and templates
- 🔄 Collaborative features
- 🔄 Multi-language support
- 🔄 Advanced customization options

## 📊 Project Status

![Status](https://img.shields.io/badge/Status-In%20Development-yellow)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

---

<div align="center">

**Built with ❤️ for educators worldwide**

[Live Demo](#) | [Documentation](docs/) | [Report Bug](https://github.com/yourusername/edugen-ai/issues) | [Request Feature](https://github.com/yourusername/edugen-ai/issues)

</div>
