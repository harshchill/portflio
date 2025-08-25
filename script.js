// Bhai thoda JS daal dete hain smooth scroll aur active link ke liye

document.addEventListener('DOMContentLoaded', function () {
    const links = Array.from(document.querySelectorAll('.nav-link'));

    // Smooth scroll
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const section = document.querySelector(targetId);
                if (section) {
                    window.scrollTo({
                        top: section.getBoundingClientRect().top + window.pageYOffset - 12,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Active link on scroll
    const sections = links
        .map(a => a.getAttribute('href'))
        .filter(href => href && href.startsWith('#'))
        .map(href => document.querySelector(href))
        .filter(Boolean);

    const setActive = () => {
        const scrollPos = window.scrollY + 80;
        let currentId = '#home';
        for (const sec of sections) {
            if (sec.offsetTop <= scrollPos) {
                currentId = '#' + sec.id;
            }
        }
        links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === currentId));
    };

    window.addEventListener('scroll', setActive);
    setActive();

    // Footer year
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
});


