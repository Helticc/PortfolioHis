const items = [
    'JavaScript', 'TypeScript', 'Python', 'C++',
    'Developer', 'Builder', 'Always Learning',
    'Open Source', 'Problem Solver', 'Student', '2028',
];
const strip = document.getElementById('strip-inner');
const doubled = [...items, ...items];
doubled.forEach((t, i) => {
    const span = document.createElement('span');
    span.className = 'strip-item' + (i % 5 === 2 ? ' accent' : '');
    span.textContent = t;
    strip.appendChild(span);
});

const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, delay) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('show'), 80);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });
revealEls.forEach(el => observer.observe(el));

const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.4 });
document.querySelectorAll('.skill-item').forEach(el => skillObserver.observe(el));

document.querySelectorAll('.projects-grid .project-card').forEach((card, i) => {
    card.style.transitionDelay = (i * 0.1) + 's';
});