// Assessment Questions and Logic
const questions = [
    {
        category: 'side',
        title: 'SIDE: What to Set Aside',
        question: 'Which of these habits or patterns most limits your potential?',
        options: [
            'Procrastination and putting things off',
            'Negative self-talk and self-doubt',
            'Overcommitment to too many things',
            'Fear of failure or taking risks'
        ]
    },
    {
        category: 'side',
        title: 'SIDE: What to Set Aside',
        question: 'What environmental factor most distracts you from your goals?',
        options: [
            'Social media and digital distractions',
            'Toxic relationships or environments',
            'Cluttered physical space',
            'Constant interruptions and noise'
        ]
    },
    {
        category: 'side',
        title: 'SIDE: What to Set Aside',
        question: 'Which mindset holds you back the most?',
        options: [
            'Perfectionism - nothing is ever good enough',
            'Comparison to others',
            'Fixed mindset - believing abilities can\'t change',
            'Victim mentality - feeling powerless'
        ]
    },
    {
        category: 'star',
        title: 'STAR: Where You Shine',
        question: 'When do you feel most energized and alive?',
        options: [
            'When helping and supporting others',
            'When creating or building something new',
            'When solving complex problems',
            'When leading and inspiring teams'
        ]
    },
    {
        category: 'star',
        title: 'STAR: Where You Shine',
        question: 'What do others consistently come to you for?',
        options: [
            'Advice and emotional support',
            'Creative ideas and innovation',
            'Strategic thinking and planning',
            'Motivation and leadership'
        ]
    },
    {
        category: 'star',
        title: 'STAR: Where You Shine',
        question: 'Which activities make you lose track of time?',
        options: [
            'Deep conversations and connecting with people',
            'Creative projects and artistic expression',
            'Research, analysis, and learning',
            'Organizing events and rallying people'
        ]
    },
    {
        category: 'star',
        title: 'STAR: Where You Shine',
        question: 'What type of impact do you most want to make?',
        options: [
            'Improving individual lives and well-being',
            'Bringing beauty and innovation to the world',
            'Advancing knowledge and understanding',
            'Driving positive change in organizations'
        ]
    },
    {
        category: 'start',
        title: 'START: What to Begin',
        question: 'Which area of personal development excites you most?',
        options: [
            'Emotional intelligence and relationships',
            'Physical health and vitality',
            'Mental skills and knowledge',
            'Spiritual growth and purpose'
        ]
    },
    {
        category: 'start',
        title: 'START: What to Begin',
        question: 'What new skill would have the biggest impact on your life?',
        options: [
            'Communication and interpersonal skills',
            'Technical or digital skills',
            'Financial literacy and management',
            'Leadership and influence'
        ]
    },
    {
        category: 'start',
        title: 'START: What to Begin',
        question: 'Which business or career area calls to you?',
        options: [
            'Service and helping professions',
            'Technology and innovation',
            'Finance and entrepreneurship',
            'Education and mentoring'
        ]
    },
    {
        category: 'start',
        title: 'START: What to Begin',
        question: 'How do you prefer to grow and learn?',
        options: [
            'Through relationships and mentorship',
            'Through hands-on experience and practice',
            'Through study and formal education',
            'Through challenges and stretch assignments'
        ]
    },
    {
        category: 'start',
        title: 'START: What to Begin',
        question: 'What type of environment helps you thrive?',
        options: [
            'Collaborative and supportive teams',
            'Creative and flexible spaces',
            'Structured and organized systems',
            'Dynamic and fast-paced settings'
        ]
    },
    {
        category: 'general',
        title: 'Life Vision',
        question: 'In 5 years, what would make you feel most fulfilled?',
        options: [
            'Having deep, meaningful relationships',
            'Creating something that lasts',
            'Becoming an expert in my field',
            'Leading positive change in the world'
        ]
    },
    {
        category: 'general',
        title: 'Values Assessment',
        question: 'Which core value resonates most deeply with you?',
        options: [
            'Connection and compassion',
            'Creativity and self-expression',
            'Growth and continuous learning',
            'Impact and making a difference'
        ]
    },
    {
        category: 'general',
        title: 'Final Reflection',
        question: 'What does success mean to you personally?',
        options: [
            'Being loved and making others feel valued',
            'Bringing my unique vision to life',
            'Mastering my craft and being respected',
            'Leaving the world better than I found it'
        ]
    }
];

// Application State
let currentQuestionIndex = 0;
let answers = [];
let userEmail = '';

// DOM Elements
const welcomeScreen = document.getElementById('welcome-screen');
const emailScreen = document.getElementById('email-screen');
const assessmentScreen = document.getElementById('assessment-screen');
const resultsScreen = document.getElementById('results-screen');
const startJourneyBtn = document.getElementById('start-journey');
const emailForm = document.getElementById('email-form');
const userEmailInput = document.getElementById('user-email');
const progressBar = document.getElementById('progress');
const progressText = document.getElementById('progress-text');
const questionTitle = document.getElementById('question-title');
const questionText = document.getElementById('question-text');
const questionOptions = document.getElementById('question-options');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

// Event Listeners
startJourneyBtn.addEventListener('click', showEmailScreen);
emailForm.addEventListener('submit', handleEmailSubmission);
prevBtn.addEventListener('click', previousQuestion);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartAssessment);

// Functions
function showScreen(screen) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
}

function showEmailScreen() {
    showScreen(emailScreen);
    userEmailInput.focus();
}

function handleEmailSubmission(e) {
    e.preventDefault();
    userEmail = userEmailInput.value.trim();
    if (userEmail) {
        showAssessment();
    }
}

function showAssessment() {
    showScreen(assessmentScreen);
    currentQuestionIndex = 0;
    answers = [];
    displayQuestion();
}

function displayQuestion() {
    const question = questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    
    progressBar.style.width = `${progress}%`;
    progressText.textContent = `${currentQuestionIndex + 1} of ${questions.length}`;
    questionTitle.textContent = question.title;
    questionText.textContent = question.question;
    
    questionOptions.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.textContent = option;
        optionElement.addEventListener('click', () => selectOption(index));
        questionOptions.appendChild(optionElement);
    });
    
    updateNavigationButtons();
}

function selectOption(optionIndex) {
    // Remove previous selections
    document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
    
    // Add selection to clicked option
    document.querySelectorAll('.option')[optionIndex].classList.add('selected');
    
    // Store answer
    answers[currentQuestionIndex] = {
        questionIndex: currentQuestionIndex,
        selectedOption: optionIndex,
        category: questions[currentQuestionIndex].category
    };
    
    updateNavigationButtons();
}

function updateNavigationButtons() {
    prevBtn.disabled = currentQuestionIndex === 0;
    nextBtn.disabled = !answers[currentQuestionIndex];
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
        
        // Restore previous selection if exists
        if (answers[currentQuestionIndex]) {
            const selectedIndex = answers[currentQuestionIndex].selectedOption;
            document.querySelectorAll('.option')[selectedIndex].classList.add('selected');
        }
    }
}

function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
        
        // Restore selection if exists
        if (answers[currentQuestionIndex]) {
            const selectedIndex = answers[currentQuestionIndex].selectedOption;
            document.querySelectorAll('.option')[selectedIndex].classList.add('selected');
        }
    } else {
        showResults();
    }
}

function analyzeAnswers() {
    const results = {
        side: [],
        star: [],
        start: []
    };
    
    // Analyze SIDE answers (what to set aside)
    const sideAnswers = answers.filter(a => questions[a.questionIndex].category === 'side');
    sideAnswers.forEach(answer => {
        const option = questions[answer.questionIndex].options[answer.selectedOption];
        results.side.push(option);
    });
    
    // Analyze STAR answers (where you shine)
    const starAnswers = answers.filter(a => questions[a.questionIndex].category === 'star');
    const starPatterns = analyzeStarPattern(starAnswers);
    results.star = starPatterns;
    
    // Analyze START answers (what to begin)
    const startAnswers = answers.filter(a => questions[a.questionIndex].category === 'start');
    const startRecommendations = analyzeStartPattern(startAnswers);
    results.start = startRecommendations;
    
    return results;
}

function analyzeStarPattern(starAnswers) {
    const patterns = {
        helper: 0,
        creator: 0,
        analyst: 0,
        leader: 0
    };
    
    starAnswers.forEach(answer => {
        const optionIndex = answer.selectedOption;
        switch(optionIndex) {
            case 0: patterns.helper++; break;
            case 1: patterns.creator++; break;
            case 2: patterns.analyst++; break;
            case 3: patterns.leader++; break;
        }
    });
    
    const dominantPattern = Object.keys(patterns).reduce((a, b) => 
        patterns[a] > patterns[b] ? a : b
    );
    
    const starInsights = {
        helper: [
            'Your gift is in connecting with and supporting others',
            'You have natural empathy and emotional intelligence',
            'People feel heard and valued in your presence',
            'Consider roles in counseling, coaching, or mentoring'
        ],
        creator: [
            'You have a unique creative vision and innovative mind',
            'You thrive when bringing new ideas to life',
            'Your originality inspires and influences others',
            'Explore opportunities in design, arts, or product development'
        ],
        analyst: [
            'You excel at understanding complex systems and problems',
            'Your logical thinking and attention to detail are exceptional',
            'You can see patterns others miss',
            'Consider fields in research, strategy, or technical expertise'
        ],
        leader: [
            'You naturally inspire and motivate others toward action',
            'You have vision and can rally people around common goals',
            'Your influence creates positive change in organizations',
            'Explore leadership roles in business, non-profit, or community'
        ]
    };
    
    return starInsights[dominantPattern];
}

function analyzeStartPattern(startAnswers) {
    const recommendations = [
        'Begin with small, daily habits that compound over time',
        'Find an accountability partner or mentor in your growth area',
        'Set aside dedicated time each week for skill development',
        'Join communities or groups aligned with your development goals'
    ];
    
    // Add specific recommendations based on dominant patterns
    const hasEmotionalFocus = startAnswers.some(a => a.selectedOption === 0);
    const hasTechnicalFocus = startAnswers.some(a => a.selectedOption === 1);
    const hasFinancialFocus = startAnswers.some(a => a.selectedOption === 2);
    const hasLeadershipFocus = startAnswers.some(a => a.selectedOption === 3);
    
    if (hasEmotionalFocus) {
        recommendations.push('Invest in emotional intelligence and relationship skills');
    }
    if (hasTechnicalFocus) {
        recommendations.push('Develop technical competencies relevant to your field');
    }
    if (hasFinancialFocus) {
        recommendations.push('Build financial literacy and business acumen');
    }
    if (hasLeadershipFocus) {
        recommendations.push('Seek leadership opportunities and executive training');
    }
    
    return recommendations.slice(0, 4); // Return top 4 recommendations
}

function showResults() {
    const results = analyzeAnswers();
    
    // Display results
    document.getElementById('side-results').innerHTML = `
        <ul>
            ${results.side.map(item => `<li>${item}</li>`).join('')}
        </ul>
    `;
    
    document.getElementById('star-results').innerHTML = `
        <ul>
            ${results.star.map(item => `<li>${item}</li>`).join('')}
        </ul>
    `;
    
    document.getElementById('start-results').innerHTML = `
        <ul>
            ${results.start.map(item => `<li>${item}</li>`).join('')}
        </ul>
    `;
    
    document.getElementById('user-email-display').textContent = userEmail;
    
    showScreen(resultsScreen);
    
    // Simulate sending email (in a real app, this would call a backend service)
    console.log('Results would be sent to:', userEmail);
    console.log('Results:', results);
}

function restartAssessment() {
    currentQuestionIndex = 0;
    answers = [];
    userEmail = '';
    userEmailInput.value = '';
    showScreen(welcomeScreen);
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    showScreen(welcomeScreen);
});