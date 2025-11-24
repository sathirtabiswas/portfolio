// Dynamic Skills Loader
const skills = ['C', 'C++', 'Java', 'Python', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap'];
const skillsContainer = document.querySelector('.skills-container');

skills.forEach(skill => {
    const skillItem = document.createElement('div');
    skillItem.className = 'col-md-3 skill-item';
    skillItem.innerHTML = `
        <div class="text-center">
            <i class="fab fa-${skill.toLowerCase()} fa-3x mb-3"></i>
            <h4>${skill}</h4>
            <div class="progress">
                <div class="progress-bar bg-gradient" role="progressbar" 
                     style="width: ${Math.floor(Math.random() * 60 + 40)}%">
                </div>
            </div>
        </div>
    `;
    skillsContainer.appendChild(skillItem);
});

// Project Card Generator
const projects = [
    {title: 'Security Software', tech: 'Java'},
    {title: 'ML Model', tech: 'Python'},
    {title: 'Mobile App', tech: 'Flutter'}
];

const projectsGrid = document.querySelector('.projects-grid');
projects.forEach(project => {
    const card = document.createElement('div');
    card.className = 'col-md-4 mb-4 project-card';
    card.innerHTML = `
        <div class="card h-100 shadow-lg">
            <img src="projectPic2.jpg" class="card-img-top" alt="${project.title}">
            <div class="card-body">
                <h5>${project.title}</h5>
                <p>${project.tech}</p>
                <div class="tech-tags"></div>
            </div>
        </div>
    `;
    projectsGrid.appendChild(card);
});

// Interactive Animations
document.addEventListener('scroll', () => {
    const elements = document.querySelectorAll('.skill-item, .project-card');
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if(rect.top < window.innerHeight - 100) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
});
