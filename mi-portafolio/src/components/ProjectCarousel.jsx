import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Asegúrate de que estas rutas sean correctas en tu proyecto
import imgRescate from '../assets/projects/rescate-fresco.png';
import imgPortafolio from '../assets/projects/portafolio.png';
import imgBice from '../assets/projects/bice.png';

const projects = [
  { 
    id: 1, 
    title: "Rescate Fresco", 
    tags: ["React", "Node.js", "AWS"], 
    img: imgRescate.src 
  },
  { 
    id: 2, 
    title: "Mi Portafolio", 
    tags: ["Astro", "Tailwind"], 
    img: imgPortafolio.src 
  },
  { 
    id: 3, 
    title: "Bice-Private", 
    tags: ["ML", "Streamlit", "Python"], 
    img: imgBice.src 
  },
];

export default function ProjectCarousel({ t }) {
  // Configuración de colores (Azul Eléctrico)
  const color_letra = "text-accent";
  const color_borde = "border-accent/40";
  const color_fondo_llamativo = "bg-accent";

  const [index, setIndex] = useState(1);
  const [offset, setOffset] = useState(480);
  const [isClient, setIsClient] = useState(false);

  // Manejo de responsividad y SSR
  useEffect(() => {
    setIsClient(true);
    
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setOffset(window.innerWidth * 0.85); // 85% del ancho de pantalla en móvil
      } else {
        setOffset(480); // 480px en desktop
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleCardClick = (i) => setIndex(i);

  // Umbral de arrastre: 60px de desplazamiento (o velocidad > 500px/s)
  const SWIPE_THRESHOLD = 60;
  const handleDragEnd = (_, info) => {
    const { offset: dx, velocity } = info;
    if (dx.x <= -SWIPE_THRESHOLD || velocity.x < -500) {
      setIndex((n) => (n + 1) % projects.length);
    } else if (dx.x >= SWIPE_THRESHOLD || velocity.x > 500) {
      setIndex((n) => (n - 1 + projects.length) % projects.length);
    }
  };

  return (
    <section id="proyectos" className="py-12 md:py-24 overflow-hidden flex flex-col items-center bg-page w-full">
      
      {/* Título Responsivo */}
      <div className="text-center mb-8 md:mb-16 px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-white light:text-zinc-950 mb-4">
          {t.headingPre} <span className={color_letra}>{t.headingHighlight}</span>
        </h2>
        <div className={`h-1 w-16 md:w-20 ${color_fondo_llamativo} mx-auto rounded-full`}></div>
      </div>

      {/* Contenedor del Carrusel */}
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        dragMomentum={false}
        onDragEnd={handleDragEnd}
        style={{ touchAction: 'pan-y' }}
        className="relative flex items-center justify-center w-full h-[400px] md:h-[550px]"
      >
        <AnimatePresence initial={false}>
          {projects.map((project, i) => {
            let position = i - index;
            if (position < -1) position += projects.length;
            if (position > 1) position -= projects.length;

            const isCenter = position === 0;

            return (
              <motion.div
                key={project.id}
                initial={false}
                animate={{
                  x: position * offset,
                  // Evitamos error de 'window' usando isClient
                  scale: isCenter ? 1 : (isClient && window.innerWidth < 768 ? 0.8 : 0.75),
                  opacity: isCenter ? 1 : 0.2,
                  filter: isCenter ? "blur(0px)" : "blur(4px)",
                  zIndex: isCenter ? 20 : 10,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                onClick={() => handleCardClick(i)}
                className="absolute w-[85%] md:w-[600px] h-[350px] md:h-[450px] cursor-pointer"
              >
                <div className="bg-surface border border-line h-full rounded-[2rem] md:rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl group">
                  
                  {/* Imagen y Tags */}
                  <div className="relative h-2/3 md:h-3/4 w-full overflow-hidden">
                    <img 
                      src={project.img} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 md:top-6 md:left-6 flex flex-wrap gap-1 md:gap-2 pr-6">
                      {project.tags.map(tag => (
                        <span key={tag} className={`text-[8px] md:text-[10px] font-black uppercase tracking-widest bg-page/70 backdrop-blur-md ${color_letra} px-2 md:px-3 py-1 md:py-1.5 rounded-full border ${color_borde}`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Info de la Carta */}
                  <div className="p-5 md:p-8 flex flex-col justify-center flex-grow bg-surface">
                    <h3 className="text-xl md:text-3xl font-bold text-fg tracking-tight">
                      {project.title}
                    </h3>
                    <p className={`${color_letra} text-[10px] md:text-xs font-bold mt-1 md:mt-2 uppercase tracking-widest`}>
                      {isCenter ? t.viewDetails : t.explore}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Navegación Inferior */}
      <div className="flex flex-col items-center gap-8 md:gap-12 mt-8">
        <div className="flex gap-1" role="group" aria-label={t.headingPre + ' ' + t.headingHighlight}>
          {projects.map((project, i) => (
            <button
              key={project.id}
              type="button"
              onClick={() => handleCardClick(i)}
              aria-label={project.title}
              aria-current={index === i ? 'true' : undefined}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <span
                className={`block h-1 rounded-full transition-all duration-500 ${
                  index === i ? 'w-8 '+color_fondo_llamativo : 'w-2 bg-surface2'
                }`}
              />
            </button>
          ))}
        </div>

        <a 
          href="#proyectos" 
          className="group flex items-center gap-3 text-subtle hover:text-fg transition-colors text-sm md:text-base font-medium"
        >
          <span>{t.allProjects}</span>
          <div className="p-1.5 border border-zinc-800 light:border-zinc-300 rounded-full group-hover:border-blue-500 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={color_letra}>
              <path d="M5 12h14m-7-7 7 7-7 7"/>
            </svg>
          </div>
        </a>
      </div>
    </section>
  );
}