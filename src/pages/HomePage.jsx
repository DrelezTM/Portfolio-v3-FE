import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Journey from '../components/Journey';
import Certificates from '../components/Certificates';
import Articles from '../components/Articles';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function HomePage() {
    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1,
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        document.querySelectorAll('.card-hover, section > div').forEach((el) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            observer.observe(el);
        });

        const typewriterElements = document.querySelectorAll('.typewriter-trigger');

        const typewriterObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const el = entry.target;

                    if (el.timeoutId) {
                        clearTimeout(el.timeoutId);
                        el.timeoutId = null;
                    }

                    if (entry.isIntersecting) {
                        if (el.dataset.animating === 'true' || el.dataset.animated === 'true') return;

                        el.dataset.animating = 'true';
                        el.dataset.animated = 'false';
                        const originalText = el.dataset.text;
                        el.textContent = '';
                        el.classList.add('typewriter-cursor');

                        let index = 0;
                        const speed = 70;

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
                        el.textContent = '';
                        el.classList.remove('typewriter-cursor');
                        el.dataset.animating = 'false';
                        el.dataset.animated = 'false';
                    }
                });
            },
            { threshold: 0.1 }
        );

        typewriterElements.forEach((el) => {
            if (!el.dataset.text) {
                el.dataset.text = el.textContent.trim();
            }
            el.textContent = '';
            typewriterObserver.observe(el);
        });

        return () => {
            observer.disconnect();
            typewriterObserver.disconnect();
        };
    }, []);

    return (
        <div className="min-h-screen font-sans antialiased text-foreground bg-background">
            <div className="noise-overlay" />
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
