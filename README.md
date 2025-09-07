# Destiny Mapper

A guided self-discovery assessment tool to help users clarify their purpose and create a personal growth map.

## Overview

Destiny Mapper is a 15-20 minute interactive journey that uses the proven **SIDE • STAR • START** framework to provide personalized insights for personal and professional development.

### The Framework

- **SIDE**: Identifies what to set aside - constraints, distractions, and limiting habits
- **STAR**: Surfaces where your talents and unique gifts shine brightest  
- **START**: Recommends what to begin developing across emotional, mental, business, spiritual, and physical domains

## Features

- ✨ Interactive assessment with 15 carefully crafted questions
- 🎯 Personalized results based on the SIDE/STAR/START framework
- 📧 Email delivery of detailed insights (simulated)
- 📱 Responsive design for all devices
- 🎨 Beautiful gradient UI with smooth animations
- 🔄 Restart capability to retake the assessment

## Technology Stack

- **Frontend**: Vanilla HTML5, CSS3, and JavaScript (ES6+)
- **Backend**: Node.js with built-in HTTP server
- **Process Management**: PM2 for production deployment
- **Styling**: Custom CSS with gradients and animations
- **Architecture**: Single Page Application (SPA)

## Quick Start

### Prerequisites

- Node.js 14.0.0 or higher
- npm (comes with Node.js)

### Installation & Running

1. **Clone or download the project files**

2. **Navigate to the project directory**
   ```bash
   cd destiny-mapper
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm start
   ```
   
   Or for production with PM2:
   ```bash
   npm run pm2:start
   ```

5. **Open your browser** and navigate to `http://localhost:3000`

### PM2 Management Commands

```bash
# Start the application with PM2
npm run pm2:start

# Check application status
npx pm2 status

# View logs
npx pm2 logs destiny-mapper

# Stop the application
npm run pm2:stop

# Restart the application  
npm run pm2:restart

# Remove from PM2
npm run pm2:delete
```

## Project Structure

```
destiny-mapper/
├── index.html              # Main application page
├── style.css               # Styling and responsive design
├── script.js               # Application logic and assessment engine
├── server.js               # Node.js HTTP server
├── package.json            # Node.js dependencies and scripts
├── ecosystem.config.js     # PM2 configuration
├── logs/                   # PM2 log files (created automatically)
├── node_modules/           # Dependencies (created after npm install)
└── README.md              # This file
```

## How It Works

1. **Welcome Screen**: Users are introduced to the assessment and its purpose
2. **Email Collection**: Users provide their email for results delivery
3. **Assessment**: 15 questions across different categories (SIDE, STAR, START, general)
4. **Analysis**: JavaScript engine analyzes responses and generates insights
5. **Results**: Personalized recommendations displayed in an attractive format
6. **Email Simulation**: Results would be sent via email (currently logged to console)

## Assessment Categories

### SIDE Questions (3 questions)
Focus on identifying limitations, distractions, and negative patterns to set aside.

### STAR Questions (4 questions)  
Discover natural talents, energy sources, and areas where the user shines.

### START Questions (5 questions)
Generate recommendations for skill development and growth areas.

### General Questions (3 questions)
Capture overall values, vision, and definition of success.

## Customization

### Adding New Questions
Edit the `questions` array in `script.js`:

```javascript
const questions = [
    {
        category: 'side|star|start|general',
        title: 'Question Category Title',
        question: 'Your question text here?',
        options: [
            'Option 1',
            'Option 2', 
            'Option 3',
            'Option 4'
        ]
    }
    // ... more questions
];
```

### Modifying Analysis Logic
The assessment analysis is handled in the `analyzeAnswers()` function. You can customize:
- Pattern recognition algorithms
- Result categorization
- Recommendation generation
- Scoring mechanisms

### Styling Changes
All styling is in `style.css` with CSS custom properties for easy theme customization:
- Color schemes
- Typography
- Layout and spacing
- Animations and transitions

## Deployment

### Local Deployment
The application runs on port 3000 by default. For production:

1. Use PM2 for process management
2. Configure reverse proxy (nginx/Apache) if needed
3. Set up SSL certificates for HTTPS
4. Configure environment variables in `ecosystem.config.js`

### Environment Configuration
Edit `ecosystem.config.js` for different environments:

```javascript
env: {
    NODE_ENV: 'development',
    PORT: 3000
},
env_production: {
    NODE_ENV: 'production', 
    PORT: 3000
}
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For questions or issues:
1. Check the logs: `npx pm2 logs destiny-mapper`
2. Verify the server is running: `npx pm2 status`
3. Test the endpoint: `curl http://localhost:3000`

## Future Enhancements

- [ ] Backend integration for email delivery
- [ ] User accounts and assessment history
- [ ] Advanced analytics and reporting
- [ ] Multi-language support
- [ ] Social sharing capabilities
- [ ] PDF report generation
- [ ] Integration with calendar apps for follow-up reminders