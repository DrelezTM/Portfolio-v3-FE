import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Certificates from './components/Certificates';
import Articles from './components/Articles';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
    useEffect(() => {
        // Certificates Filter Script
        const certFilterBtns = document.querySelectorAll('.cert-filter-btn');
        const certItems = document.querySelectorAll('.cert-item');

        certFilterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active button classes
                certFilterBtns.forEach(b => {
                    b.classList.remove('bg-primary', 'text-primary-foreground', 'border-primary');
                    b.classList.add('bg-card', 'text-muted-foreground', 'border-border');
                });
                btn.classList.remove('bg-card', 'text-muted-foreground', 'border-border');
                btn.classList.add('bg-primary', 'text-primary-foreground', 'border-primary');

                const filterValue = btn.getAttribute('data-filter');

                certItems.forEach(item => {
                    const itemCategory = item.getAttribute('data-category');
                    if (filterValue === 'all' || itemCategory === filterValue) {
                        item.classList.remove('hidden');
                        // Reset scroll animation triggers
                        item.classList.remove('animate-fade-in');
                        void item.offsetWidth; // Reflow to restart animation
                        item.classList.add('animate-fade-in');
                    } else {
                        item.classList.add('hidden');
                    }
                });
            });
        });

        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe all cards and sections
        document.querySelectorAll('.card-hover, section > div').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            observer.observe(el);
        });

        // Typewriter Effect Script
        const typewriterElements = document.querySelectorAll('.typewriter-trigger');

        const typewriterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const el = entry.target;

                // Clear any existing timeout to avoid overlap
                if (el.timeoutId) {
                    clearTimeout(el.timeoutId);
                    el.timeoutId = null;
                }

                if (entry.isIntersecting) {
                    // Only start typing if not already typed/animating
                    if (el.dataset.animating === 'true' || el.dataset.animated === 'true') return;

                    el.dataset.animating = 'true';
                    el.dataset.animated = 'false';
                    const originalText = el.dataset.text;
                    el.textContent = '';
                    el.classList.add('typewriter-cursor');

                    let index = 0;
                    const speed = 70; // typing speed in ms

                    function type() {
                        if (index < originalText.length) {
                            el.textContent += originalText.charAt(index);
                            index++;
                            el.timeoutId = setTimeout(type, speed);
                        } else {
                            el.dataset.animating = 'false';
                            el.dataset.animated = 'true';
                        }
                    }
                    type();
                } else {
                    // Scrolled out of view (unscroll) -> clear text and reset state
                    el.textContent = '';
                    el.classList.remove('typewriter-cursor');
                    el.dataset.animating = 'false';
                    el.dataset.animated = 'false';
                }
            });
        }, { threshold: 0.1 });

        typewriterElements.forEach(el => {
            if (!el.dataset.text) {
                el.dataset.text = el.textContent.trim();
            }
            el.textContent = ''; // Clear initially
            typewriterObserver.observe(el);
        });

        return () => {
            observer.disconnect();
            typewriterObserver.disconnect();
        }
    }, []);

    return (
        <div className="min-h-screen font-sans antialiased text-foreground bg-background">
            {/* Noise Overlay */}
            <div className="noise-overlay"></div>

            <Navbar />
            <Hero />
            <Skills />
            <Projects />
            <Journey />
            <Certificates />
            <Articles />
            <Contact />
            <Footer />
        </div>
    );
}

export default App;
