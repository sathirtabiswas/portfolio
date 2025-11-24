// ==========================================================================
// Icon Initialization
// ==========================================================================

// Initialize Lucide icons when the page loads
lucide.createIcons();

// ==========================================================================
// Smooth Scrolling
// ==========================================================================

/**
 * Smoothly scrolls to the specified section
 * @param {string} id - The ID of the section to scroll to
 */
function scrollToSection(id) {
    const element = document.getElementById(id);
    
    if (element) {
        element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// ==========================================================================
// Scroll Animations
// ==========================================================================

// Create an intersection observer for scroll animations
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    },
    {
        threshold: 0.1,
        rootMargin: '0px'
    }
);

// Observe all elements with the animate-on-scroll class
document.querySelectorAll('.animate-on-scroll').forEach((element) => {
    observer.observe(element);
});

// ==========================================================================
// Skills Section
// ==========================================================================

// Skills data configuration
const skills = [
    { 
        name: 'C', 
        level: '90%' 
    },
    { 
        name: 'C++', 
        level: '85%' 
    },
    { 
        name: 'Java', 
        level: '80%' 
    },
    { 
        name: 'Python', 
        level: '75%' 
    },
    { 
        name: 'HTML', 
        level: '95%' 
    },
    { 
        name: 'CSS', 
        level: '90%' 
    },
    { 
        name: 'JavaScript', 
        level: '85%' 
    },
    { 
        name: 'Bootstrap', 
        level: '90%' 
    }
];

/**
 * Creates and populates the skills section
 */
function populateSkills() {
    const skillsGrid = document.getElementById('skills-grid');
    
    if (!skillsGrid) return;

    skills.forEach(skill => {
        const skillElement = document.createElement('div');
        skillElement.className = 'animate-on-scroll';
        
        skillElement.innerHTML = `
            <div class="bg-white/10 rounded-lg p-6 hover:bg-white/20 transition-colors duration-300">
                <h3 class="text-xl font-semibold mb-4">
                    ${skill.name}
                </h3>
                <div class="w-full bg-gray-700 rounded-full h-2.5">
                    <div
                        class="bg-gradient-to-r from-purple-400 to-pink-600 h-2.5 rounded-full skill-bar"
                        style="--skill-level: ${skill.level}"
                    ></div>
                </div>
            </div>
        `;
        
        skillsGrid.appendChild(skillElement);
    });

    // Animate skill bars on scroll
    const skillBars = document.querySelectorAll('.skill-bar');
    skillBars.forEach(bar => {
        bar.style.width = '0%';
        bar.style.transition = 'width 1.5s ease';
    });

    const skillBarObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.width = entry.target.style.getPropertyValue('--skill-level');
                }
            });
        },
        {
            threshold: 0.5
        }
    );

    skillBars.forEach(bar => {
        skillBarObserver.observe(bar);
    });
}

// ==========================================================================
// Projects Section
// ==========================================================================

// Projects data configuration
const projects = [
    {
        title: 'Student Management System',
        description: 'A comprehensive system built with Java to manage student records and academic performance.',
        tech: ['Java', 'MySQL', 'Swing'],
        link: '#'
    },
    {
        title: 'Weather App',
        description: 'Real-time weather application using Python and weather API integration.',
        tech: ['Python', 'API', 'tkinter'],
        link: '#'
    },
    {
        title: 'E-commerce Website',
        description: 'Fully responsive e-commerce website with shopping cart functionality.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
        link: '#'
    }
];

/**
 * Creates and populates the projects section
 */
function populateProjects() {
    const projectsGrid = document.getElementById('projects-grid');
    
    if (!projectsGrid) return;

    projects.forEach(project => {
        const projectElement = document.createElement('div');
        projectElement.className = 'animate-on-scroll';
        
        projectElement.innerHTML = `
            <div class="bg-white/10 rounded-lg p-6 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
                <h3 class="text-xl font-semibold mb-4">
                    ${project.title}
                </h3>
                <p class="mb-4">
                    ${project.description}
                </p>
                <div class="flex flex-wrap gap-2 mb-4">
                    ${project.tech.map(tech => `
                        <span class="bg-purple-500/30 px-3 py-1 rounded-full text-sm">
                            ${tech}
                        </span>
                    `).join('')}
                </div>
                <a href="${project.link}" class="text-purple-400 hover:text-purple-300 transition-colors duration-300">
                    View Project <i data-lucide="arrow-right" class="inline-block w-4 h-4"></i>
                </a>
            </div>
        `;
        
        projectsGrid.appendChild(projectElement);
    });

    // Reinitialize Lucide icons for project links
    lucide.createIcons();
}

// ==========================================================================
// Contact Form
// ==========================================================================

/**
 * Handles the contact form submission
 * @param {Event} e - The form submission event
 */
function handleContactFormSubmission(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        alert('Thank you for your message! I will get back to you soon.');
        e.target.reset();
    }, 1000);
}

// Add event listener to contact form
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', handleContactFormSubmission);
}

// ==========================================================================
// Initialize Components
// ==========================================================================

// Wait for DOM to be fully loaded before initializing
document.addEventListener('DOMContentLoaded', () => {
    populateSkills();
    populateProjects();
});

// ==========================================================================
// Dynamic Navbar Background on Scroll
// ==========================================================================

window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// ==========================================================================
// Dynamic Year in Footer (Optional)
// ==========================================================================

const yearElement = document.getElementById('current-year');
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}