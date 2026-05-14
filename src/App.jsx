import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  Menu, X, Globe, ExternalLink, Mail, MapPin, Phone, ArrowUp, Sun, Moon
} from 'lucide-react';

// Import local images
import eCommerceImg from './assets/E-Commerce Platform.jpg';
import analyticsImg from './assets/Enterprise Analytics Dashboard.jpg';
import financeImg from './assets/Finance Tracker.jpg';
import fitnessImg from './assets/Fitness Coach App.jpg';
import gamingImg from './assets/Gaming Room Visualization.jpg';
import watchImg from './assets/Luxury Watch Animation.jpg';
import headphonesImg from './assets/Premium Headphones 3D.jpg';
import taskImg from './assets/Task & Project Management.jpg';

// Moments images
import moment1 from './assets/2f119f16ee220e275a85d139bba348b6.jpg';
import moment2 from './assets/3b7676421caa6c3637082ea8625fb0dd.jpg';
import moment3 from './assets/68aa613db13accf414562a2ec1fd72d7.jpg';
import moment4 from './assets/b966a4bfbb3c9b3ce0d1052335abffb8.jpg';
import moment5 from './assets/d13757f4e5f7d4a2b94481716a2b6075.jpg';
import moment6 from './assets/fcd8310354601ee5a6f161324cee0ada.jpg';

const SocialIcons = {
  Github: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
    </svg>
  ),
  Instagram: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  ),
  Twitter: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
    </svg>
  ),
  Linkedin: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
      <rect x="2" y="9" width="4" height="12"></rect>
      <circle cx="4" cy="4" r="2"></circle>
    </svg>
  )
};


// --- TRANSLATIONS ---
const translations = {
  en: {
    nav: {
      projects: "Works",
      contact: "Contact"
    },
    hero: {
      title: "BAN Digital",
      subtitle: "Breaking All Norms",
      cta: "View Our Works"
    },
    projects: {
      title: "Our Works",
      sections: [
        {
          id: "web",
          title: "Web Projects",
          number: "01",
          items: [
            { id: 1, title: "Enterprise Analytics Dashboard", category: "Web", image: analyticsImg, desc: "Real-time data visualization platform" },
            { id: 2, title: "E-Commerce Platform", category: "Web", image: eCommerceImg, desc: "Modern online store with advanced features" },
            { id: 3, title: "Task & Project Management", category: "Web", image: taskImg, desc: "Collaborative workspace with real-time sync" }
          ]
        },
        {
          id: "3d",
          title: "3D & Animation",
          number: "02",
          items: [
            { id: 4, title: "Premium Headphones 3D", category: "3D", image: headphonesImg, desc: "Photorealistic 3D product rendering" },
            { id: 5, title: "Luxury Watch Animation", category: "3D", image: watchImg, desc: "High-end product showcase animation" },
            { id: 6, title: "Gaming Room Visualization", category: "3D", image: gamingImg, desc: "Immersive interior 3D visualization" }
          ]
        },
        {
          id: "mobile",
          title: "Mobile Applications",
          number: "03",
          items: [
            { id: 7, title: "Finance Tracker", category: "Mobile", image: financeImg, desc: "Personal finance management app" },
            { id: 8, title: "Fitness Coach App", category: "Mobile", image: fitnessImg, desc: "Personalized workout and nutrition plans" }
          ]
        }
      ]
    },
    contact: {
      title: "Let's Create Together",
      form: {
        name: "Name",
        email: "Email",
        subject: "Subject",
        message: "Message",
        submit: "Send Message"
      },
      info: {
        address: "123 Digital Ave, Cyber City",
        phone: "+1 (555) 000-1111",
        email: "hello@bandigital.xyz"
      }
    },
    moments: {
      title: "Moments",
      items: [
        { image: moment1, rotate: "-6deg" },
        { image: moment2, rotate: "4deg" },
        { image: moment3, rotate: "-3deg" },
        { image: moment4, rotate: "5deg" },
        { image: moment5, rotate: "-4deg" },
        { image: moment6, rotate: "6deg" }
      ]
    },
    footer: {
      rights: "© 2026 BAN Digital. All rights reserved."
    }
  },
  ru: {
    nav: {
      projects: "Работы",
      contact: "Контакт"
    },
    hero: {
      title: "BAN Digital",
      subtitle: "Breaking All Norms",
      cta: "Посмотреть наши работы"
    },
    projects: {
      title: "Наши работы",
      sections: [
        {
          id: "web",
          title: "Веб-проекты",
          number: "01",
          items: [
            { id: 1, title: "Аналитическая панель", category: "Веб", image: analyticsImg, desc: "Платформа визуализации данных в реальном времени" },
            { id: 2, title: "E-Commerce Платформа", category: "Веб", image: eCommerceImg, desc: "Современный интернет-магазин" },
            { id: 3, title: "Управление задачами", category: "Веб", image: taskImg, desc: "Рабочее пространство с синхронизацией" }
          ]
        },
        {
          id: "3d",
          title: "3D и Анимация",
          number: "02",
          items: [
            { id: 4, title: "Premium Наушники 3D", category: "3D", image: headphonesImg, desc: "Фотореалистичный 3D рендеринг продукта" },
            { id: 5, title: "Анимация Часов", category: "3D", image: watchImg, desc: "Анимация для демонстрации элитных часов" },
            { id: 6, title: "Визуализация Игровой Комнаты", category: "3D", image: gamingImg, desc: "Иммерсивная 3D визуализация интерьера" }
          ]
        },
        {
          id: "mobile",
          title: "Мобильные Приложения",
          number: "03",
          items: [
            { id: 7, title: "Финансовый Трекер", category: "Моб", image: financeImg, desc: "Приложение для управления финансами" },
            { id: 8, title: "Фитнес Тренер", category: "Моб", image: fitnessImg, desc: "Персональные планы тренировок и питания" }
          ]
        }
      ]
    },
    contact: {
      title: "Давайте творить вместе",
      form: {
        name: "Имя",
        email: "Email",
        subject: "Тема",
        message: "Сообщение",
        submit: "Отправить"
      },
      info: {
        address: "ул. Цифровая 123, Сайбер Сити",
        phone: "+7 (555) 000-1111",
        email: "hello@bandigital.xyz"
      }
    },
    moments: {
      title: "Моменты",
      items: [
        { image: moment1, rotate: "-6deg" },
        { image: moment2, rotate: "4deg" },
        { image: moment3, rotate: "-3deg" },
        { image: moment4, rotate: "5deg" },
        { image: moment5, rotate: "-4deg" },
        { image: moment6, rotate: "6deg" }
      ]
    },
    footer: {
      rights: "© 2026 BAN Digital. Все права защищены."
    }
  }
};

// --- COMPONENTS ---

const CursorSpotlight = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[60] overflow-hidden"
      style={{
        background: `radial-gradient(circle 400px at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 240, 255, 0.05), transparent 80%)`
      }}
    />
  );
};

const Navbar = ({ lang, setLang, t, theme, setTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { id: 'projects', label: t.nav.projects },
    { id: 'contact', label: t.nav.contact },
  ];

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'py-4 glass' : 'py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold font-display tracking-tighter"
        >
          BAN<span className="text-primary">.DIGITAL</span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {item.label}
            </button>
          ))}
          <div className="flex items-center gap-4 ml-4 pl-4 border-l border-border/20">
            <button
              onClick={() => setLang(lang === 'en' ? 'ru' : 'en')}
              className="p-2 glass rounded-full hover:border-primary transition-all"
              title="Change Language"
            >
              <Globe className="w-5 h-5" />
            </button>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 glass rounded-full hover:border-primary transition-all"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-blue-500" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden items-center gap-4">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 glass rounded-full"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button onClick={() => setLang(lang === 'en' ? 'ru' : 'en')} className="p-2 glass rounded-full">
            <Globe className="w-5 h-5" />
          </button>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full glass p-6 flex flex-col gap-6 md:hidden"
          >
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-xl font-bold text-left hover:text-primary"
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ t, theme }) => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: null, y: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationFrame;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
    };

    class Particle {
      constructor() {
        this.reset();
        this.x = Math.random() * window.innerWidth;
        this.y = Math.random() * window.innerHeight;
      }

      reset() {
        this.x = Math.random() * window.innerWidth;
        this.y = Math.random() * window.innerHeight;
        this.size = Math.random() * 2.8 + 0.6;
        this.speedX = Math.random() * 0.3 - 0.15;
        this.speedY = Math.random() * 0.3 - 0.15;
        this.density = (Math.random() * 30) + 1;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > window.innerWidth) this.speedX *= -1;
        if (this.y < 0 || this.y > window.innerHeight) this.speedY *= -1;

        if (mouseRef.current.x !== null) {
          let dx = mouseRef.current.x - this.x;
          let dy = mouseRef.current.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          let maxDistance = 150;
          if (distance < maxDistance) {
            let force = (maxDistance - distance) / maxDistance;
            let directionX = (dx / distance) * force * this.density * 0.5;
            let directionY = (dy / distance) * force * this.density * 0.5;
            this.x -= directionX;
            this.y -= directionY;
          }
        }
      }

      draw() {
        ctx.fillStyle = theme === 'dark' ? 'rgba(0, 240, 255, 0.8)' : 'rgba(0, 150, 255, 0.8)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = theme === 'dark' ? 10 : 5;
        ctx.shadowColor = theme === 'dark' ? 'rgba(0, 240, 255, 0.5)' : 'rgba(0, 150, 255, 0.3)';
      }
    }

    const init = () => {
      resize();
      particles = Array.from({ length: 180 }, () => new Particle());
    };

    const animate = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.shadowBlur = 0;

      particles.forEach(p => {
        p.update();
        p.draw();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            const opacity = (1 - dist / 140) * (theme === 'dark' ? 0.7 : 0.4);
            ctx.strokeStyle = theme === 'dark' ? `rgba(0, 240, 255, ${opacity})` : `rgba(0, 100, 255, ${opacity})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      animationFrame = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = null;
      mouseRef.current.y = null;
    };

    init();
    animate();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [theme]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-75" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-primary font-mono tracking-[0.3em] mb-6 text-sm"
        >
          {t.hero.tag}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-7xl md:text-9xl font-bold font-display mb-6 leading-tight tracking-tighter"
        >
          {t.hero.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-2xl md:text-4xl text-gray-300 mb-12 font-medium"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
        >
          <button
            onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
            className="bg-primary text-black font-bold px-10 py-4 rounded-2xl flex items-center gap-3 mx-auto hover:scale-105 transition-transform text-lg"
          >
            {t.hero.cta}
            <span className="text-2xl">↓</span>
          </button>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500"
      >
        <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-primary rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};




const Projects = ({ t }) => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section-padding bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto mb-20">
        <h2 className="text-6xl md:text-8xl font-bold text-center mb-24 tracking-tighter">{t.projects.title}</h2>

        {t.projects.sections.map((section) => (
          <div key={section.id} className="mb-32 last:mb-0">
            <h3 className="text-4xl font-bold mb-12 flex items-center gap-6">
              <span className="text-primary font-mono text-2xl opacity-50">{section.number}</span>
              {section.title}
            </h3>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {section.items.map((project) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-primary/50 transition-all duration-500"
                >
                  <div className="relative aspect-video overflow-hidden bg-zinc-800 flex items-center justify-center text-6xl">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                    />
                    <div className="relative z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/40 w-full h-full flex items-center justify-center backdrop-blur-sm">
                      <ExternalLink className="w-10 h-10 text-primary" />
                    </div>
                  </div>
                  <div className="p-8">
                    <h4 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h4>
                    <p className="text-gray-400 leading-relaxed">{project.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="glass max-w-4xl w-full rounded-3xl overflow-hidden grid md:grid-cols-2"
              onClick={e => e.stopPropagation()}
            >
              <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
              <div className="p-12 flex flex-col justify-center">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-6 right-6 p-2 glass rounded-full hover:bg-primary hover:text-black"
                >
                  <X />
                </button>
                <p className="text-primary font-bold mb-4 uppercase tracking-widest">{selectedProject.category}</p>
                <h2 className="text-4xl font-bold mb-6">{selectedProject.title}</h2>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  {selectedProject.desc}
                </p>
                <button className="btn-primary w-fit flex items-center gap-2">
                  Visit Site <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};


const Moments = ({ t }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15 });

    const cards = sectionRef.current.querySelectorAll('.marvel-card');
    cards.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="moments" ref={sectionRef} className="section-padding bg-zinc-100 dark:bg-black transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-6xl font-bold text-center mb-20">{t.moments.title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {t.moments.items.map((item, i) => (
            <div
              key={i}
              className="marvel-card"
              style={{ '--rotate': item.rotate }}
            >
              <img
                src={item.image}
                className="w-full rounded-3xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer"
                alt={`Moment ${i}`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


const Contact = ({ t }) => {
  return (
    <section id="contact" className="section-padding">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">
        <div>
          <h2 className="text-6xl font-bold mb-12 tracking-tighter">{t.contact.title}</h2>
          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-primary">
                <MapPin />
              </div>
              <div>
                <p className="text-gray-500 text-sm uppercase tracking-widest mb-1">Address</p>
                <p className="text-xl font-bold">{t.contact.info.address}</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-primary">
                <Phone />
              </div>
              <div>
                <p className="text-gray-500 text-sm uppercase tracking-widest mb-1">Phone</p>
                <p className="text-xl font-bold">{t.contact.info.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-primary">
                <Mail />
              </div>
              <div>
                <p className="text-gray-500 text-sm uppercase tracking-widest mb-1">Email</p>
                <p className="text-xl font-bold">{t.contact.info.email}</p>
              </div>
            </div>
          </div>
        </div>

        <form className="glass p-12 rounded-[40px] space-y-8" onSubmit={e => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-500">{t.contact.form.name}</label>
            <input type="text" className="w-full bg-transparent border-b-2 border-border focus:border-primary outline-none py-3 transition-colors" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-500">{t.contact.form.email}</label>
            <input type="email" className="w-full bg-transparent border-b-2 border-border focus:border-primary outline-none py-3 transition-colors" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-500">{t.contact.form.subject}</label>
            <input type="text" className="w-full bg-transparent border-b-2 border-border focus:border-primary outline-none py-3 transition-colors" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-500">{t.contact.form.message}</label>
            <textarea rows="4" className="w-full bg-transparent border-b-2 border-border focus:border-primary outline-none py-3 transition-colors resize-none"></textarea>
          </div>
          <button className="btn-primary w-full py-5 text-xl">
            {t.contact.form.submit}
          </button>
        </form>
      </div>
    </section>
  );
};

const Footer = ({ t }) => {
  return (
    <footer className="py-20 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div>
          <div className="text-3xl font-bold font-display tracking-tighter mb-4">
            BAN<span className="text-primary">.DIGITAL</span>
          </div>
          <p className="text-gray-500 max-w-sm">
            Pushing the boundaries of digital creativity. Let's build the future together.
          </p>
        </div>

        <div className="flex gap-8 text-2xl">
          <SocialIcons.Github className="hover:text-primary cursor-pointer transition-colors w-8 h-8" />
          <SocialIcons.Instagram className="hover:text-primary cursor-pointer transition-colors w-8 h-8" />
          <SocialIcons.Twitter className="hover:text-primary cursor-pointer transition-colors w-8 h-8" />
          <SocialIcons.Linkedin className="hover:text-primary cursor-pointer transition-colors w-8 h-8" />
        </div>

        <div className="text-gray-500 text-sm">
          {t.footer.rights}
        </div>
      </div>
    </footer>
  );
};

const LoadingScreen = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="fixed inset-0 z-[200] bg-bg flex flex-col items-center justify-center"
    >
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360]
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="w-20 h-20 border-4 border-primary border-t-transparent rounded-full mb-8"
      />
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 200 }}
        transition={{ duration: 2 }}
        className="h-1 bg-primary rounded-full"
      />
    </motion.div>
  );
};

// --- MAIN APP ---

export default function App() {
  const [lang, setLang] = useState('en');
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'dark';
    }
    return 'dark';
  });
  const [isLoading, setIsLoading] = useState(true);
  const t = translations[lang];

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 2500);
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative">
      <AnimatePresence>
        {isLoading && <LoadingScreen />}
      </AnimatePresence>

      <div className="noise" />
      <CursorSpotlight />

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-[70] origin-left"
        style={{ scaleX }}
      />

      <Navbar lang={lang} setLang={setLang} t={t} theme={theme} setTheme={setTheme} />

      <main>
        <Hero t={t} theme={theme} />
        <Projects t={t} />
        <Moments t={t} />
        <Contact t={t} />
      </main>

      <Footer t={t} />

      {/* Back to top button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-10 right-10 z-50 p-4 glass rounded-full text-primary hover:bg-primary hover:text-black transition-all"
      >
        <ArrowUp className="w-6 h-6" />
      </motion.button>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}} />
    </div>
  );
}
