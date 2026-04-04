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
  const [index, setIndex] = useState(1); 

  const handleCardClick = (i) => setIndex(i);

  return (
    <section className="py-24 overflow-hidden flex flex-col items-center bg-black">
      <div className="relative flex items-center justify-center w-full h-[550px]">
        
        <AnimatePresence initial={false}>
          {projects.map((project, i) => {
            // Lógica de posición infinita
            let position = i - index;
            if (position < -1) position += projects.length;
            if (position > 1) position -= projects.length;

            const isCenter = position === 0;

            return (
              <motion.div
                key={project.id}
                initial={false}
                animate={{
                  x: position * 480, // Espaciado entre tarjetas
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
                  
                  {/* Contenedor Imagen + Tags */}
                  <div className="relative h-3/4 w-full overflow-hidden">
                    <img 
                      src={project.img} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    
                    {/* Tags Flotantes */}
                    <div className="absolute top-6 left-6 flex flex-wrap gap-2 pr-6">
                      {project.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-black uppercase tracking-widest bg-black/70 backdrop-blur-md text-emerald-400 px-3 py-1.5 rounded-full border border-emerald-500/30">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Cuerpo de la tarjeta */}
                  <div className="p-8 flex flex-col justify-center flex-grow bg-zinc-900">
                    <h3 className="text-3xl font-bold text-white tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-emerald-500/60 text-xs font-bold mt-2 uppercase tracking-widest">
                      {isCenter ? "Click para ver detalles" : "Ver Proyecto"}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Indicadores de posición (Puntos) */}
      <div className="flex gap-3 mt-12">
        {projects.map((_, i) => (
          <button
            key={i}
            onClick={() => handleCardClick(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              index === i ? 'w-10 bg-emerald-500' : 'w-2 bg-zinc-800'
            }`}
          />
        ))}
      </div>
    </section>
  );
}