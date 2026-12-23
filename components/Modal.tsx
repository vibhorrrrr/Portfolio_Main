import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, Layers, Activity, Github, FileText } from 'lucide-react';
import type { SystemProject } from '../types';

interface ModalProps {
  onClose: () => void;
  project: SystemProject | null;
}

// Shows only what each project actually is: its own description, capabilities, stack and links.
const Modal: React.FC<ModalProps> = ({ onClose, project }) => {
  const isOpen = Boolean(project);
  const reduce = useReducedMotion();
  const hidden = reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 16, filter: 'blur(10px)' };
  const spring = reduce ? { duration: 0.2 } : { type: 'spring' as const, bounce: 0, duration: 0.42 };
  const title = project?.title ?? '';
  const techStack = project?.techStack ?? [];
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          key="modal-backdrop"
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/45 backdrop-blur-[2px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div 
            key="modal-content"
            className="w-full max-w-4xl mat-dark rounded-[28px] max-h-[90vh] overflow-y-auto scrollbar-hide relative"
            initial={hidden}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={hidden}
            transition={spring}
            onClick={(e) => e.stopPropagation()}
          >
              {/* Header */}
              <div className="sticky top-0 p-6 flex justify-between items-center z-10 border-b border-white/10 bg-[rgba(18,19,24,0.55)] backdrop-blur-xl">
                  <div>
                      <h3 className="text-xl font-bold text-white">{title}</h3>
                      <div className="flex gap-2 mt-2">
                          {techStack.map(tech => (
                              <span key={tech} className="text-[10px] bg-neutral-900 border border-neutral-700 px-2 py-0.5 text-neutral-400 font-mono">
                                  {tech}
                              </span>
                          ))}
                      </div>
                  </div>
                  <button onClick={onClose} aria-label="Close" className="press rounded-full p-2 text-neutral-300 hover:text-white bg-white/5 hover:bg-white/10 transition-colors">
                      <X size={24} />
                  </button>
              </div>

              {/* Content */}
              <div className="p-8 grid grid-cols-1 md:grid-cols-5 gap-8">
                  <div className="md:col-span-3 space-y-4">
                      <p className="text-neutral-400 italic">{project?.philosophy}</p>
                      <Section title="What it does" icon={Layers}>
                          <p className="text-neutral-300 text-sm leading-relaxed">{project?.description}</p>
                      </Section>
                  </div>
                  <div className="md:col-span-2 space-y-6">
                      {project && project.capabilities.length > 0 && (
                          <Section title="Capabilities" icon={Activity}>
                              <ul className="list-disc list-inside text-sm text-neutral-300 space-y-1">
                                  {project.capabilities.map((c) => <li key={c}>{c}</li>)}
                              </ul>
                          </Section>
                      )}
                      <div className="flex flex-col gap-2">
                          {project?.repoUrl && (
                              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-white border border-neutral-700 px-3 py-2 hover:border-neutral-400 transition-colors">
                                  <Github size={14} /> Source code
                              </a>
                          )}
                          {project?.paperUrl && (
                              <a href={project.paperUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-white border border-neutral-700 px-3 py-2 hover:border-neutral-400 transition-colors">
                                  <FileText size={14} /> Paper
                              </a>
                          )}
                      </div>
                  </div>
              </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Section = ({ title, icon: Icon, children }: any) => (
    <div>
        <div className="flex items-center gap-2 mb-3 text-white">
            <Icon size={16} className="text-neural" />
            <h4 className="font-bold text-sm uppercase tracking-wide">{title}</h4>
        </div>
        {children}
    </div>
);

export default Modal;