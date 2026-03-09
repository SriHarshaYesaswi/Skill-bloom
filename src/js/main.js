// Skill Bloom App - Main JavaScript
class SkillBloomApp {
    constructor() {
        this.courses = [
            {
                id: 'digital-content',
                title: 'Digital Content Creation',
                description: 'Learn to create engaging videos, blogs, and social media content from home.',
                icon: 'fas fa-video',
                keywords: ['video', 'blog', 'content', 'youtube', 'social media', 'digital']
            },
            {
                id: 'home-service',
                title: 'Home-Based Service',
                description: 'Start your own service business: tutoring, consulting, or virtual assistance.',
                icon: 'fas fa-home',
                keywords: ['tutoring', 'consulting', 'virtual assistant', 'service', 'business']
            },
            {
                id: 'admin-skills',
                title: 'Administrative Skills',
                description: 'Master organizational and administrative skills for remote work opportunities.',
                icon: 'fas fa-clipboard-list',
                keywords: ['admin', 'organization', 'office', 'data entry', 'management']
            },
            {
                id: 'creative-commerce',
                title: 'Creative Commerce',
                description: 'Turn your creativity into income through art, crafts, and handmade products.',
                icon: 'fas fa-palette',
                keywords: ['art', 'crafts', 'handmade', 'etsy', 'creative', 'sell']
            },
            {
                id: 'financial-independence',
                title: 'Financial Independence',
                description: 'Learn budgeting, saving, and investment basics to secure your family\'s future.',
                icon: 'fas fa-chart-line',
                keywords: ['finance', 'money', 'budget', 'investment', 'saving', 'independence']
            },
            {
                id: 'communication-languages',
                title: 'Communication & Languages',
                description: 'Improve communication skills and learn new languages for better opportunities.',
                icon: 'fas fa-comments',
                keywords: ['communication', 'language', 'english', 'speaking', 'writing']
            },
            {
                id: 'home-repair',
                title: 'Specialized Home Repair',
                description: 'Learn essential home maintenance and repair skills to save money and help others.',
                icon: 'fas fa-tools',
                keywords: ['repair', 'maintenance', 'tools', 'plumbing', 'electrical', 'fix']
            },
            {
                id: 'health-wellness',
                title: 'Health & Wellness',
                description: 'Focus on physical and mental health through nutrition, exercise, and mindfulness.',
                icon: 'fas fa-heart',
                keywords: ['health', 'wellness', 'fitness', 'nutrition', 'mental health', 'exercise']
            },
            {
                id: 'design-environment',
                title: 'Design & Environment',
                description: 'Create beautiful, sustainable living spaces and learn eco-friendly practices.',
                icon: 'fas fa-leaf',
                keywords: ['design', 'environment', 'sustainable', 'eco', 'interior', 'green']
            }
        ];

        this.currentUser = null;
        this.isVoiceMode = false;
        this.recognition = null;
        this.synthesis = window.speechSynthesis;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupVoiceRecognition();
        this.setupAuthentication();
        this.loadUserSession();
    }

    setupEventListeners() {
        // Search functionality
        const searchInput = document.getElementById('searchInput');
        const voiceSearchBtn = document.getElementById('voiceSearchBtn');
        
        if (searchInput) {
            searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
        }
        
        if (voiceSearchBtn) {
            voiceSearchBtn.addEventListener('click', () => this.toggleVoiceMode());
        }

        // Accessibility toggle
        const accessibilityToggle = document.getElementById('accessibilityToggle');
        if (accessibilityToggle) {
            accessibilityToggle.addEventListener('click', () => this.toggleIlliterateMode());
        }

        // Course enrollment buttons
        this.setupCourseButtons();

        // Modal event listeners
        this.setupModalListeners();
    }

    setupCourseButtons() {
        const enrollButtons = document.querySelectorAll('.enroll-btn');
        enrollButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const courseCard = e.target.closest('.course-card');
                const courseTitle = courseCard.querySelector('.course-title').textContent;
                const courseDescription = courseCard.querySelector('.course-description').textContent;
                this.openEnrollmentModal(courseTitle, courseDescription);
            });
        });
    }

    setupModalListeners() {
        // Authentication modals
        const loginBtn = document.getElementById('loginBtn');
        const signupBtn = document.getElementById('signupBtn');
        const signInModal = document.getElementById('signInModal');
        const signUpModal = document.getElementById('signUpModal');
        const enrollmentModal = document.getElementById('enrollmentModal');

        // Open modals
        if (loginBtn) {
            loginBtn.addEventListener('click', () => this.openModal('signInModal'));
        }
        if (signupBtn) {
            signupBtn.addEventListener('click', () => this.openModal('signUpModal'));
        }

        // Close modals
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                this.closeModal(modal.id);
            });
        });

        // Modal backdrop close
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal.id);
                }
            });
        });

        // Form submissions
        const signInForm = document.getElementById('signInForm');
        const signUpForm = document.getElementById('signUpForm');
        const enrollmentForm = document.getElementById('enrollmentForm');

        if (signInForm) {
            signInForm.addEventListener('submit', (e) => this.handleSignIn(e));
        }
        if (signUpForm) {
            signUpForm.addEventListener('submit', (e) => this.handleSignUp(e));
        }
        if (enrollmentForm) {
            enrollmentForm.addEventListener('submit', (e) => this.handleEnrollment(e));
        }

        // Switch between sign in/up
        const switchToSignUp = document.getElementById('switchToSignUp');
        const switchToSignIn = document.getElementById('switchToSignIn');
        
        if (switchToSignUp) {
            switchToSignUp.addEventListener('click', (e) => {
                e.preventDefault();
                this.closeModal('signInModal');
                this.openModal('signUpModal');
            });
        }
        
        if (switchToSignIn) {
            switchToSignIn.addEventListener('click', (e) => {
                e.preventDefault();
                this.closeModal('signUpModal');
                this.openModal('signInModal');
            });
        }

        // Logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.handleLogout());
        }
    }

    setupAuthentication() {
        const authControls = document.querySelector('.auth-controls');
        const userProfile = document.querySelector('.user-profile');
        
        if (this.currentUser) {
            authControls?.classList.add('hidden');
            userProfile?.classList.remove('hidden');
            const userName = document.getElementById('userName');
            if (userName) userName.textContent = this.currentUser.name;
        } else {
            authControls?.classList.remove('hidden');
            userProfile?.classList.add('hidden');
        }
    }

    loadUserSession() {
        const userData = localStorage.getItem('skillBloomUser');
        if (userData) {
            this.currentUser = JSON.parse(userData);
            this.setupAuthentication();
        }
    }

    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }

    openEnrollmentModal(courseTitle, courseDescription) {
        if (!this.currentUser) {
            this.openModal('signInModal');
            this.speak('Please sign in first to enroll in courses.');
            return;
        }

        const modal = document.getElementById('enrollmentModal');
        const titleElement = document.getElementById('enrollmentCourseTitle');
        const descriptionElement = document.getElementById('enrollmentCourseDescription');
        
        if (titleElement) titleElement.textContent = courseTitle;
        if (descriptionElement) descriptionElement.textContent = courseDescription;
        
        this.openModal('enrollmentModal');
    }

    handleSignIn(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const email = formData.get('email');
        const password = formData.get('password');

        // Simple validation (in real app, this would be server-side)
        if (email && password) {
            this.currentUser = {
                name: email.split('@')[0],
                email: email
            };
            localStorage.setItem('skillBloomUser', JSON.stringify(this.currentUser));
            this.setupAuthentication();
            this.closeModal('signInModal');
            this.speak(`Welcome back, ${this.currentUser.name}!`);
        }
    }

    handleSignUp(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const userData = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            age: formData.get('age'),
            location: formData.get('location')
        };

        this.currentUser = userData;
        localStorage.setItem('skillBloomUser', JSON.stringify(this.currentUser));
        this.setupAuthentication();
        this.closeModal('signUpModal');
        this.speak(`Welcome to Skill Bloom, ${this.currentUser.name}!`);
    }

    handleEnrollment(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const enrollmentData = {
            course: document.getElementById('enrollmentCourseTitle').textContent,
            reason: formData.get('reason'),
            experience: formData.get('experience'),
            goals: formData.get('goals'),
            timeCommitment: formData.get('timeCommitment'),
            notifications: formData.get('notifications') === 'on',
            user: this.currentUser.email,
            enrolledAt: new Date().toISOString()
        };

        // Store enrollment data
        const enrollments = JSON.parse(localStorage.getItem('skillBloomEnrollments') || '[]');
        enrollments.push(enrollmentData);
        localStorage.setItem('skillBloomEnrollments', JSON.stringify(enrollments));

        this.closeModal('enrollmentModal');
        this.speak(`Successfully enrolled in ${enrollmentData.course}! Check your email for next steps.`);
        
        // Reset form
        document.getElementById('enrollmentForm').reset();
    }

    handleLogout() {
        this.currentUser = null;
        localStorage.removeItem('skillBloomUser');
        this.setupAuthentication();
        this.speak('You have been logged out. Thank you for using Skill Bloom!');
    }

    setupVoiceRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.lang = 'en-US';
            
            this.recognition.onresult = (event) => {
                const command = event.results[0][0].transcript.toLowerCase();
                this.processVoiceCommand(command);
            };
            
            this.recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                this.speak('Sorry, I didn\'t understand that. Please try again.');
            };
        }
    }

    toggleVoiceMode() {
        this.isVoiceMode = !this.isVoiceMode;
        const overlay = document.getElementById('voiceOverlay');
        
        if (this.isVoiceMode) {
            overlay.style.display = 'flex';
            this.speak('Voice mode activated. Say a command or say "exit voice mode" to return.');
            this.startListening();
        } else {
            overlay.style.display = 'none';
            this.speak('Voice mode deactivated.');
        }
    }

    startListening() {
        if (this.recognition && this.isVoiceMode) {
            this.recognition.start();
        }
    }

    processVoiceCommand(command) {
        console.log('Voice command:', command);
        
        if (command.includes('exit voice mode') || command.includes('stop')) {
            this.toggleVoiceMode();
            return;
        }
        
        if (command.includes('courses')) {
            this.speak('Here are our available courses for homemakers and caregivers.');
            document.getElementById('coursesSection').scrollIntoView({ behavior: 'smooth' });
        }
        else if (command.includes('about')) {
            this.speak('Skill Bloom empowers homemakers and caregivers with practical skills for financial independence.');
            document.getElementById('aboutSection').scrollIntoView({ behavior: 'smooth' });
        }
        else if (command.includes('contact')) {
            this.speak('You can contact us through our website or email.');
            document.querySelector('.footer').scrollIntoView({ behavior: 'smooth' });
        }
        else if (command.includes('sign in') || command.includes('login')) {
            this.openModal('signInModal');
            this.speak('Opening sign in form.');
        }
        else if (command.includes('sign up') || command.includes('register')) {
            this.openModal('signUpModal');
            this.speak('Opening sign up form.');
        }
        else if (command.includes('search')) {
            const searchTerm = command.replace('search', '').trim();
            this.handleSearch(searchTerm);
            this.speak(`Searching for ${searchTerm} courses.`);
        }
        else if (command.includes('enroll')) {
            const courseKeyword = command.replace('enroll', '').trim();
            const course = this.findCourseByKeyword(courseKeyword);
            if (course) {
                this.openEnrollmentModal(course.title, course.description);
                this.speak(`Opening enrollment for ${course.title}.`);
            } else {
                this.speak('Course not found. Please try a different course name.');
            }
        }
        else {
            this.speak('I can help you with courses, about us, contact, sign in, sign up, search, or enrollment. What would you like to do?');
        }
        
        // Continue listening
        setTimeout(() => {
            if (this.isVoiceMode) {
                this.startListening();
            }
        }, 2000);
    }

    findCourseByKeyword(keyword) {
        return this.courses.find(course => 
            course.keywords.some(k => k.includes(keyword.toLowerCase())) ||
            course.title.toLowerCase().includes(keyword.toLowerCase())
        );
    }

    handleSearch(query) {
        if (!query.trim()) {
            this.showAllCourses();
            return;
        }
        
        const filteredCourses = this.courses.filter(course => 
            course.title.toLowerCase().includes(query.toLowerCase()) ||
            course.description.toLowerCase().includes(query.toLowerCase()) ||
            course.keywords.some(keyword => keyword.toLowerCase().includes(query.toLowerCase()))
        );
        
        this.displayCourses(filteredCourses);
        
        if (filteredCourses.length === 0) {
            this.speak(`No courses found for "${query}". Try searching for digital content, finance, or admin skills.`);
        } else {
            this.speak(`Found ${filteredCourses.length} course${filteredCourses.length > 1 ? 's' : ''} for "${query}".`);
        }
    }

    displayCourses(courses) {
        const coursesGrid = document.querySelector('.courses-grid');
        if (!coursesGrid) return;
        
        coursesGrid.innerHTML = courses.map(course => `
            <div class="course-card" data-course-id="${course.id}">
                <div class="course-image">
                    <i class="${course.icon} course-icon" aria-hidden="true"></i>
                </div>
                <div class="course-content">
                    <h3 class="course-title">${course.title}</h3>
                    <p class="course-description">${course.description}</p>
                    <button class="enroll-btn" aria-label="Enroll in ${course.title}">
                        <i class="fas fa-user-plus" aria-hidden="true"></i>
                        Enroll Now
                    </button>
                </div>
            </div>
        `).join('');
        
        // Re-setup course buttons after dynamic content
        this.setupCourseButtons();
    }

    showAllCourses() {
        this.displayCourses(this.courses);
    }

    toggleIlliterateMode() {
        document.body.classList.toggle('illiterate-mode');
        const isActive = document.body.classList.contains('illiterate-mode');
        
        const toggle = document.getElementById('accessibilityToggle');
        if (toggle) {
            toggle.classList.toggle('active', isActive);
        }
        
        if (isActive) {
            this.speak('Accessibility mode activated. Larger text and voice navigation are now available.');
        } else {
            this.speak('Accessibility mode deactivated.');
        }
    }

    speak(text) {
        if (this.synthesis) {
            // Cancel any ongoing speech
            this.synthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 0.8;
            utterance.pitch = 1.0;
            utterance.volume = 0.8;
            
            this.synthesis.speak(utterance);
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SkillBloomApp();
});