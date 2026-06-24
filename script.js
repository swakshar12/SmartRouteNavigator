// Smooth scrolling for navigation links
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Calculate route demo
function calculateRoute() {
    const startPoint = document.getElementById('start-point').value;
    const endPoint = document.getElementById('end-point').value;

    if (!startPoint || !endPoint) {
        alert('Please enter both starting point and destination');
        return;
    }

    // Simulate route calculation with random values
    const shortestDistance = (Math.random() * 10 + 2).toFixed(1);
    const shortestTime = Math.floor(Math.random() * 20 + 15);
    const fastestDistance = (Math.random() * 12 + 2.5).toFixed(1);
    const fastestTime = Math.floor(Math.random() * 18 + 10);
    const scenicDistance = (Math.random() * 15 + 5).toFixed(1);
    const scenicTime = Math.floor(Math.random() * 25 + 20);

    // Update results
    document.getElementById('shortest-distance').textContent = `Distance: ${shortestDistance} km`;
    document.getElementById('shortest-time').textContent = `Time: ${shortestTime} minutes`;
    document.getElementById('fastest-distance').textContent = `Distance: ${fastestDistance} km`;
    document.getElementById('fastest-time').textContent = `Time: ${fastestTime} minutes`;
    document.getElementById('scenic-distance').textContent = `Distance: ${scenicDistance} km`;
    document.getElementById('scenic-time').textContent = `Time: ${scenicTime} minutes`;

    // Show results
    document.getElementById('route-result').style.display = 'grid';
}

// Newsletter form submission
function handleNewsletterSubmit(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    
    // Simulate subscription
    alert(`Thank you for subscribing with ${email}! 🎉`);
    event.target.reset();
}

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active navigation highlight
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add active state styling
const style = document.createElement('style');
style.textContent = `
    .nav-links a.active {
        color: var(--primary-color);
        font-weight: 700;
    }
`;
document.head.appendChild(style);