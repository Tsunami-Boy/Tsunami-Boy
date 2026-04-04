import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import imgRescate from '../assets/projects/rescate-fresco.png';
import imgPortafolio from '../assets/projects/portafolio.png';
import imgBice from '../assets/projects/bice.png';

const projects = [
  { 
    id: 1, 
    title: "Rescate Fresco", 
    tags: ["React", "Node.js", "AWS", "Test"], 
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
    tags: ["ML", "Streamlit", "BERTopic", "Plotly"], 
    img: imgBice.src 
  },
];

export default function ProjectCarousel() {
  const color_letra = "text-blue-500";
  const color_hover_borde = "hover:border-blue-600/40";
  const color_borde = "border-blue-600/40";
  const color_fondo_llamativo = "bg-blue-500";
  const color_fondo = "bg-blue-500/5";

  const [index, setIndex] = useState(1); 

  const handleCardClick = (i) => setIndex(i);

  return (
    <section className="py-24 overflow-hidden flex flex-col items-center bg-black">
      
      {/* Título de la Sección */}
      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold text-white mb-4">
          Proyectos <span className={color_letra}>Destacados</span>
        </h2>
        <div className={`h-1 w-20 ${color_fondo_llamativo} mx-auto rounded-full`}></div>
      </div>

      <div className="relative flex items-center justify-center w-full h-[550px]">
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
                  x: position * 480,
                  scale: isCenter ? 1 : 0.75,
                  opacity: isCenter ? 1 : 0.3,
                  filter: isCenter ? "blur(0px)" : "blur(6px)",
                  zIndex: isCenter ? 20 : 10,
                }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
                onClick={() => handleCardClick(i)}
                className="absolute w-[90%] md:w-[600px] h-[450px] cursor-pointer"
              >
                <div className="bg-zinc-900 border border-zinc-800 h-full rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl transition-all duration-500 group">
                  <div className="relative h-3/4 w-full overflow-hidden">
                    <img 
                      src={project.img} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-6 left-6 flex flex-wrap gap-2 pr-6">
                      {project.tags.map(tag => (
                        <span key={tag} className={`text-[10px] font-black uppercase tracking-widest bg-black/70 backdrop-blur-md ${color_letra} px-3 py-1.5 rounded-full border ${color_borde}`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-8 flex flex-col justify-center flex-grow bg-zinc-900">
                    <h3 className="text-3xl font-bold text-white tracking-tight">
                      {project.title}
                    </h3>
                    <p className={`${color_letra} text-xs font-bold mt-2 uppercase tracking-widest`}>
                      {isCenter ? "Click para ver detalles" : "Ver Proyecto"}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Indicadores y Botón Final */}
      <div className="flex flex-col items-center gap-12 mt-12">
        {/* Puntos (Dots) */}
        <div className="flex gap-3">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => handleCardClick(i)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                index === i ? 'w-10 '+color_fondo_llamativo : 'w-2 bg-zinc-800'
              }`}
            />
          ))}
        </div>

        {/* Botón "Ver Todos" */}
        <a 
          href="/proyectos" 
          className="group flex items-center gap-3 text-zinc-400 hover:text-white transition-colors duration-300 font-medium"
        >
          <span>Todos mis proyectos</span>
          <div className="p-2 border border-zinc-800 rounded-full group-hover:border-blue-500 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={color_letra}>
              <path d="M5 12h14m-7-7 7 7-7 7"/>
            </svg>
          </div>
        </a>
      </div>
    </section>
  );
}