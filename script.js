/* ====================================
   AI CAREER SUGGESTION SYSTEM
   Main JavaScript File
   ==================================== */

// ====================================
// DATA: INTERESTS OPTIONS (Exactly 14)
// ====================================
const interestsOptions = [
    "Technology & Innovation",
    "Business & Entrepreneurship",
    "Education & Learning",
    "Creative Arts & Design",
    "Data, Research & Analysis",
    "Law, Policy & Justice",
    "Healthcare & Wellbeing",
    "Beauty, Fashion & Lifestyle",
    "Media, Content & Communication",
    "Social Impact & Helping People",
    "Travel, Adventure & Exploration",
    "Leadership & Management",
    "Problem Solving & Strategy",
    "Nature, Environment & Sustainability"
];

// ====================================
// DATA: STRENGTHS OPTIONS (Exactly 14)
// ====================================
const strengthsOptions = [
    "Logical & Critical Thinking",
    "Creativity & Imagination",
    "Communication Skills",
    "Leadership Ability",
    "Empathy & Emotional Understanding",
    "Analytical Thinking",
    "Adaptability & Flexibility",
    "Organization & Planning",
    "Teamwork & Collaboration",
    "Attention to Detail",
    "Decision Making",
    "Risk Taking & Initiative",
    "Curiosity & Exploration",
    "Resilience & Persistence"
];

// ====================================
// DATA: CAREER DATABASE
// This simulates AI knowledge base
// Each career has keywords that match with interests and strengths
// ====================================
const careerDatabase = [
    {
        name: "Software Engineer",
        keywords: ["technology", "innovation", "problem solving", "logical", "analytical", "attention to detail"],
        skills: ["Programming Languages (Python, Java, JavaScript)", "Problem-Solving & Algorithms", "Version Control (Git)"]
    },
    {
        name: "Data Scientist",
        keywords: ["data", "research", "analysis", "analytical", "logical", "critical thinking", "problem solving"],
        skills: ["Statistical Analysis & Mathematics", "Machine Learning & AI", "Data Visualization Tools"]
    },
    {
        name: "UX/UI Designer",
        keywords: ["creative", "arts", "design", "technology", "creativity", "imagination", "empathy"],
        skills: ["Design Tools (Figma, Adobe XD)", "User Research & Testing", "Prototyping & Wireframing"]
    },
    {
        name: "Marketing Manager",
        keywords: ["business", "entrepreneurship", "communication", "creative", "leadership", "strategy"],
        skills: ["Digital Marketing Strategies", "Data Analytics & Insights", "Content Creation & Storytelling"]
    },
    {
        name: "Teacher / Educator",
        keywords: ["education", "learning", "communication", "empathy", "helping people", "social impact"],
        skills: ["Curriculum Development", "Classroom Management", "Educational Technology"]
    },
    {
        name: "Entrepreneur / Business Owner",
        keywords: ["business", "entrepreneurship", "leadership", "risk taking", "initiative", "decision making"],
        skills: ["Business Strategy & Planning", "Financial Management", "Networking & Relationship Building"]
    },
    {
        name: "Graphic Designer",
        keywords: ["creative", "arts", "design", "creativity", "imagination", "attention to detail"],
        skills: ["Adobe Creative Suite (Photoshop, Illustrator)", "Typography & Color Theory", "Brand Identity Design"]
    },
    {
        name: "Medical Doctor",
        keywords: ["healthcare", "wellbeing", "helping people", "analytical", "resilience", "empathy"],
        skills: ["Medical Knowledge & Diagnosis", "Patient Communication", "Continuous Learning & Research"]
    },
    {
        name: "Environmental Scientist",
        keywords: ["nature", "environment", "sustainability", "research", "analysis", "curiosity"],
        skills: ["Environmental Assessment", "Data Collection & Analysis", "Sustainability Practices"]
    },
    {
        name: "Lawyer / Legal Advisor",
        keywords: ["law", "policy", "justice", "analytical", "critical thinking", "communication"],
        skills: ["Legal Research & Writing", "Critical Analysis", "Negotiation & Advocacy"]
    },
    {
        name: "Content Creator / Influencer",
        keywords: ["media", "content", "communication", "creative", "creativity", "social impact"],
        skills: ["Video Production & Editing", "Social Media Strategy", "Personal Branding"]
    },
    {
        name: "Financial Analyst",
        keywords: ["business", "data", "analysis", "analytical", "attention to detail", "decision making"],
        skills: ["Financial Modeling", "Market Research", "Excel & Data Analysis Tools"]
    },
    {
        name: "Human Resources Manager",
        keywords: ["leadership", "management", "empathy", "communication", "organization", "helping people"],
        skills: ["Talent Acquisition & Recruitment", "Employee Relations", "HR Policy Development"]
    },
    {
        name: "Architect",
        keywords: ["creative", "design", "problem solving", "attention to detail", "innovation", "strategy"],
        skills: ["3D Modeling Software (AutoCAD, SketchUp)", "Building Codes & Regulations", "Spatial Design"]
    },
    {
        name: "Journalist / News Reporter",
        keywords: ["media", "communication", "curiosity", "research", "social impact", "adaptability"],
        skills: ["Investigative Research", "Writing & Editing", "Interview Techniques"]
    },
    {
        name: "Fashion Designer",
        keywords: ["beauty", "fashion", "lifestyle", "creative", "creativity", "imagination", "attention to detail"],
        skills: ["Fashion Illustration", "Textile Knowledge", "Trend Forecasting"]
    },
    {
        name: "Travel Consultant / Tour Guide",
        keywords: ["travel", "adventure", "exploration", "communication", "helping people", "adaptability"],
        skills: ["Destination Knowledge", "Customer Service", "Trip Planning & Logistics"]
    },
    {
        name: "Psychologist / Therapist",
        keywords: ["healthcare", "wellbeing", "helping people", "empathy", "emotional understanding", "communication"],
        skills: ["Therapeutic Techniques", "Active Listening", "Mental Health Assessment"]
    },
    {
        name: "Project Manager",
        keywords: ["leadership", "management", "organization", "planning", "teamwork", "problem solving"],
        skills: ["Project Management Tools (Asana, Jira)", "Agile Methodology", "Risk Management"]
    },
    {
        name: "Social Worker",
        keywords: ["social impact", "helping people", "empathy", "communication", "resilience", "adaptability"],
        skills: ["Case Management", "Community Resources Knowledge", "Crisis Intervention"]
    },
    {
        name: "Product Manager",
        keywords: ["technology", "business", "leadership", "strategy", "problem solving", "decision making"],
        skills: ["Product Development Lifecycle", "Market Analysis", "User Story Creation"]
    },
    {
        name: "Research Scientist",
        keywords: ["research", "analysis", "curiosity", "exploration", "logical", "analytical"],
        skills: ["Research Methodology", "Statistical Software (R, SPSS)", "Scientific Writing"]
    },
    {
        name: "Chef / Culinary Artist",
        keywords: ["creative", "creativity", "imagination", "attention to detail", "adaptability"],
        skills: ["Culinary Techniques", "Menu Development", "Food Safety & Hygiene"]
    },
    {
        name: "Photographer",
        keywords: ["creative", "arts", "media", "creativity", "imagination", "attention to detail"],
        skills: ["Camera Operation & Settings", "Photo Editing (Lightroom, Photoshop)", "Lighting & Composition"]
    },
    {
        name: "Management Consultant",
        keywords: ["business", "strategy", "problem solving", "analytical", "leadership", "communication"],
        skills: ["Business Analysis", "Strategic Planning", "Stakeholder Management"]
    }
];


// ====================================
// FUNCTION: Initialize Form Page
// This runs when career.html loads
// ====================================
function initializeForm() {
    // Get container elements
    const interestsContainer = document.getElementById('interestsContainer');
    const strengthsContainer = document.getElementById('strengthsContainer');
    
    // Only run if we're on the career.html page
    if (!interestsContainer || !strengthsContainer) return;
    
    // Generate checkboxes for interests
    interestsOptions.forEach((interest, index) => {
        const checkboxHtml = `
            <div class="col-md-6 checkbox-item">
                <input type="checkbox" id="interest_${index}" name="interests" value="${interest}">
                <label for="interest_${index}">${interest}</label>
            </div>
        `;
        interestsContainer.innerHTML += checkboxHtml;
    });
    
    // Generate checkboxes for strengths
    strengthsOptions.forEach((strength, index) => {
        const checkboxHtml = `
            <div class="col-md-6 checkbox-item">
                <input type="checkbox" id="strength_${index}" name="strengths" value="${strength}">
                <label for="strength_${index}">${strength}</label>
            </div>
        `;
        strengthsContainer.innerHTML += checkboxHtml;
    });
    
    // Add validation and limit checking
    addCheckboxLimits();
    
    // Handle form submission
    const form = document.getElementById('careerForm');
    form.addEventListener('submit', handleFormSubmit);
}


// ====================================
// FUNCTION: Add Checkbox Limits
// Limits: Max 4 interests, Max 3 strengths
// ====================================
function addCheckboxLimits() {
    // Get all interest checkboxes
    const interestCheckboxes = document.querySelectorAll('input[name="interests"]');
    interestCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const checkedCount = document.querySelectorAll('input[name="interests"]:checked').length;
            if (checkedCount > 4) {
                this.checked = false;
                alert('You can select maximum 4 interests.');
            }
        });
    });
    
    // Get all strength checkboxes
    const strengthCheckboxes = document.querySelectorAll('input[name="strengths"]');
    strengthCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const checkedCount = document.querySelectorAll('input[name="strengths"]:checked').length;
            if (checkedCount > 3) {
                this.checked = false;
                alert('You can select maximum 3 strengths.');
            }
        });
    });
}


// ====================================
// FUNCTION: Handle Form Submission
// Collects user input and generates results
// ====================================
function handleFormSubmit(event) {
    event.preventDefault(); // Prevent page reload
    
    // Get selected interests
    const selectedInterests = Array.from(document.querySelectorAll('input[name="interests"]:checked'))
        .map(cb => cb.value);
    
    // Get selected strengths
    const selectedStrengths = Array.from(document.querySelectorAll('input[name="strengths"]:checked'))
        .map(cb => cb.value);
    
    // Get additional info
    const additionalInfo = document.getElementById('additionalInfo').value;
    
    // Validation
    const interestsError = document.getElementById('interestsError');
    const strengthsError = document.getElementById('strengthsError');
    
    let isValid = true;
    
    if (selectedInterests.length < 1 || selectedInterests.length > 4) {
        interestsError.style.display = 'block';
        isValid = false;
    } else {
        interestsError.style.display = 'none';
    }
    
    if (selectedStrengths.length < 1 || selectedStrengths.length > 3) {
        strengthsError.style.display = 'block';
        isValid = false;
    } else {
        strengthsError.style.display = 'none';
    }
    
    if (!isValid) return;
    
    // Store data in sessionStorage to pass to result page
    const userData = {
        interests: selectedInterests,
        strengths: selectedStrengths,
        additionalInfo: additionalInfo
    };
    
    sessionStorage.setItem('careerUserData', JSON.stringify(userData));
    
    // Redirect to results page
    window.location.href = 'result.html';
}


// ====================================
// FUNCTION: AI Career Matching Algorithm
// This simulates AI reasoning by scoring careers
// ====================================
function generateCareerRecommendations(userData) {
    // Convert user inputs to lowercase for matching
    const userKeywords = [
        ...userData.interests.map(i => i.toLowerCase()),
        ...userData.strengths.map(s => s.toLowerCase())
    ];
    
    // Score each career based on keyword matches
    const scoredCareers = careerDatabase.map(career => {
        let score = 0;
        
        // Count how many keywords match
        userKeywords.forEach(userKeyword => {
            career.keywords.forEach(careerKeyword => {
                // If user keyword is found in career keyword
                if (careerKeyword.includes(userKeyword) || userKeyword.includes(careerKeyword)) {
                    score++;
                }
            });
        });
        
        return {
            ...career,
            score: score
        };
    });
    
    // Sort careers by score (highest first)
    scoredCareers.sort((a, b) => b.score - a.score);
    
    // Return top 3 careers
    return scoredCareers.slice(0, 3);
}


// ====================================
// FUNCTION: Generate AI Explanation
// Creates natural language explanation for why career fits
// ====================================
function generateExplanation(career, userData) {
    // This simulates AI text generation
    // In a real system, this would call Claude API or ChatGPT API
    
    /*
    ==========================================
    SECTION FOR REAL AI API INTEGRATION
    ==========================================
    
    To integrate real AI (Claude or ChatGPT):
    
    1. Get API key from Anthropic or OpenAI
    2. Replace the logic below with an API call:
    
    const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': 'YOUR_API_KEY'
        },
        body: JSON.stringify({
            model: 'claude-3-sonnet-20240229',
            messages: [{
                role: 'user',
                content: `Explain in 2-3 sentences why ${career.name} is suitable for someone with interests in ${userData.interests.join(', ')} and strengths in ${userData.strengths.join(', ')}.`
            }]
        })
    });
    
    ==========================================
    */
    
    // Simulated AI explanation generation
    const interestsStr = userData.interests.slice(0, 2).join(' and ');
    const strengthsStr = userData.strengths.slice(0, 2).join(' and ');
    
    const templates = [
        `This career is an excellent match for you because it directly aligns with your interest in ${interestsStr}. Your strength in ${strengthsStr} will help you excel in the day-to-day responsibilities of this role. This field offers opportunities for growth and meaningful impact.`,
        
        `Given your passion for ${interestsStr}, this career path will keep you engaged and motivated. Your ${strengthsStr} are highly valued in this profession and will set you apart from others. You'll find this work both challenging and rewarding.`,
        
        `Your combination of interest in ${interestsStr} and strength in ${strengthsStr} makes you a natural fit for this career. This role will allow you to leverage your unique abilities while working in an area you're passionate about. The career prospects in this field are strong and growing.`
    ];
    
    // Randomly select a template for variety
    const randomIndex = Math.floor(Math.random() * templates.length);
    return templates[randomIndex];
}


// ====================================
// FUNCTION: Display Results
// Shows the top 3 career recommendations on result page
// ====================================
function displayResults() {
    // Only run on result.html page
    const resultsContainer = document.getElementById('resultsContainer');
    if (!resultsContainer) return;
    
    // Get user data from sessionStorage
    const userData = JSON.parse(sessionStorage.getItem('careerUserData'));
    
    // If no data, redirect back to form
    if (!userData) {
        window.location.href = 'career.html';
        return;
    }
    
    // Generate career recommendations using AI algorithm
    const topCareers = generateCareerRecommendations(userData);
    
    // Display each career as a card
    topCareers.forEach((career, index) => {
        const explanation = generateExplanation(career, userData);
        
        const careerCard = `
            <div class="card career-card">
                <div class="card-body p-4">
                    <div class="career-rank">Recommendation #${index + 1}</div>
                    <h3 class="career-title">${career.name}</h3>
                    <p class="career-explanation">${explanation}</p>
                    
                    <div class="skills-section mt-4">
                        <h5>💡 Recommended Skills to Develop:</h5>
                        <div>
                            ${career.skills.map(skill => `<span class="skill-badge">${skill}</span>`).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        resultsContainer.innerHTML += careerCard;
    });
}


// ====================================
// INITIALIZE APPLICATION
// Run appropriate function based on current page
// ====================================
document.addEventListener('DOMContentLoaded', function() {
    // Check which page we're on and initialize accordingly
    if (document.getElementById('careerForm')) {
        // We're on career.html
        initializeForm();
    } else if (document.getElementById('resultsContainer')) {
        // We're on result.html
        displayResults();
    }
});