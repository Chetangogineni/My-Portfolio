// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    renderContent();
    handleLoader();
    initTypingEffect();
    initScrollEffects();
}

function handleLoader() {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1500); // Simulate loading time
}

function renderContent() {
    // Render Projects
    const projectsContainer = document.getElementById('projects-grid');
    projectsContainer.innerHTML = PROJECTS.map(project => `
        <div class="project-card">
            
            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tags">
                    ${project.tech.map(tech => `<span class="tag">${tech}</span>`).join('')}
                </div>

            </div>
        </div>
    `).join('');

    // Render Experience
    const experienceContainer = document.getElementById('experience-timeline');
    experienceContainer.innerHTML = EXPERIENCE.map((exp, index) => `
        <div class="timeline-item ${index % 2 === 0 ? 'left' : 'right'}">
            <div class="timeline-content">
                <span class="timeline-date">${exp.date}</span>
                <h3>${exp.role || exp.degree}</h3>
                <h4>${exp.company}</h4>
                <p>${exp.description}</p>
            </div>
        </div>
        </div>
    `).join('');

    // Render Education
    const educationContainer = document.getElementById('education-timeline');
    if (educationContainer) {
        educationContainer.innerHTML = EDUCATION.map((edu, index) => `
            <div class="timeline-item ${index % 2 === 0 ? 'left' : 'right'}">
                <div class="timeline-content">
                    <span class="timeline-date">${edu.date}</span>
                    <h3>${edu.role}</h3>
                    <h4>${edu.company}</h4>
                    <p>${edu.description}</p>
                </div>
            </div>
        `).join('');
    }

    // Render Skills
    const skillsContainer = document.getElementById('skills-grid');
    skillsContainer.innerHTML = SKILLS.map(skill => `
        <div class="skill-item">
            <i class="${skill.icon}"></i>
            <span class="skill-name">${skill.name}</span>
        </div>
    `).join('');

    // Render Contact Info
    const contactContainer = document.getElementById('contact-info');
    contactContainer.innerHTML = `
        <div class="contact-item">
            <i class="fas fa-envelope"></i>
            <div>
                <h4>Email</h4>
                <p>${USERS.email}</p>
            </div>
        </div>
        <div class="contact-item">
            <i class="fas fa-phone"></i>
            <div>
                <h4>Phone</h4>
                <p>${USERS.phone}</p>
            </div>
        </div>
        <div class="contact-item">
            <i class="fas fa-globe"></i>
            <div>
                <h4>Socials</h4>
                <p>
                    <a href="${USERS.social.linkedin}" style="margin-right: 10px;">LinkedIn</a>
                    <a href="${USERS.social.github}">GitHub</a>
                </p>
            </div>
        </div>
    `;

    // Render Hero Name (Static replacement just in case)
    document.getElementById('hero-name').textContent = USERS.name;
    document.getElementById('hero-role').textContent = USERS.role;
    document.getElementById('resume-btn').href = USERS.resumeLink;

    // Render Career Objective
    const careerContainer = document.getElementById('career-content');
    if (careerContainer) {
        careerContainer.textContent = USERS.careerObjective;
    }
}

function initTypingEffect() {
    const textElement = document.getElementById('hero-role');
    const texts = [USERS.role, "Problem Solver", "Creative Designer"];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentText = texts[textIndex];

        if (isDeleting) {
            textElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            textElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

function initScrollEffects() {
    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(26, 15, 63, 0.95)';
            navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
        } else {
            navbar.style.background = 'rgba(26, 15, 63, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Mobile Menu Toggle
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');

    menuBtn.addEventListener('click', () => {
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(26, 15, 63, 0.95)';
            navLinks.style.padding = '2rem';
        }
    });
}

