import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  MapPin, 
  Building2, 
  Calendar, 
  CheckCircle2, 
  Wrench, 
  Eye, 
  Play,
  ChevronLeft, 
  ChevronRight, 
  X, 
  Layers, 
  Sparkles, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

const isVideoMedia = (url?: string): boolean => {
  if (!url) return false;
  return url.toLowerCase().endsWith('.mp4') || url.toLowerCase().endsWith('.webm') || url.toLowerCase().endsWith('.ogg');
};

export interface MinorProject {
  id: string;
  title: string;
  client: string;
  location: string;
  category: string;
  completionDate: string;
  description: string;
  images: string[];
  keyDetails: string[];
  specs?: { label: string; value: string }[];
}

export const MINOR_PROJECTS_DATA: MinorProject[] = [
  {
    id: 'mp-1',
    title: 'Another Deep Well Drilling Construction in Mariveles, Bataan - MARIWAD',
    client: 'MARIWAD',
    location: 'Alas-asin High School, Marivels, Bataan',
    category: 'drilling',
    completionDate: 'Completed December 2026',
    description: '',
    images: [
      '/images/MinorProj/bataan7.jpg',
      '/images/MinorProj/bataan1.jpg',
       '/images/MinorProj/bataan2.jpg',
       '/images/MinorProj/bataan3.jpg',
       '/images/MinorProj/bataan4.jpg',
       '/images/MinorProj/bataan5.jpg',
       '/images/MinorProj/bataan6.jpg'
    ],
    keyDetails: [
      
    ],
    specs: [
      { label: 'Equipment', value: 'Crawler Type - Rotary Drilling Machine' },
    ]
  },
  {
    id: 'mp-2',
    title: 'Deep Well Drilling for SKZ Farm | Percussion Drilling Method',
    client: 'SKZ Poultry Farm',
    location: 'Gen. Emilio Aguinaldo, Cavite',
    category: 'drilling and electro-mech',
    completionDate: 'Completed November 2026',
    description: '',
    images: [
      '/images/MinorProj/skzfinal.mp4',
      '/images/MinorProj/skz5.jpg',
      '/images/MinorProj/skz2.jpg',
      '/images/MinorProj/skz3.jpg',
      '/images/MinorProj/skz4.jpg',
      '/images/MinorProj/skz1.jpg'
    ],
    keyDetails: [
      
    ],
    specs: [
      { label: 'Equipment', value: 'Percussion Drilling Machine' },

    ]
  },
  {
    id: 'mp-3',
    title: 'Another Deep Well Construction Project for SFWD | Northwoods Subdivision',
    client: 'San Fernando Water District',
    location: 'Northwoods Subd.',
    category: 'drilling and electro-mech',
    completionDate: 'Completed November 2026',
    description: '',
    images: [
      '/images/MinorProj/Northwoods.mp4',
      '/images/MinorProj/northwoods1.jpg',
      '/images/MinorProj/northwoods2.jpg',
      '/images/MinorProj/northwoods3.jpg'
    ],
    keyDetails: [
      
    ],
    specs: [
      { label: 'Equipment', value: 'Crawler Type - Rotary Drilling Machine' },
    ]
  },
  {
    id: 'mp-4',
    title: 'Construction of a Deep Water Well in Capijana Village',
    client: 'Capijana Village',
    location: 'San Rafael, Bulacan',
    category: 'drilling and electro-mech',
    completionDate: 'Completed July 2026',
    description: '',
    images: [
      '/images/Capijana Village.mp4',
      '/images/MinorProj/capijana1.jpeg'
    ],
    keyDetails: [
      
    ],
    specs: [
      { label: 'Equipment', value: 'Percussion Drilling Machine' },
    ]
  },
  {
    id: 'mp-5',
    title: 'Deep Well Chemical Rehabilitation & High-Pressure Surging',
    client: 'Petron Refinery',
    location: 'Limay, Bataan',
    category: 'rehabilitation',
    completionDate: 'Completed 2025',
    description: '.',
    images: [
      '/images/portfolio_images/rehab1.png',
      '/images/portfolio_images/rehab2.png',
      '/images/portfolio_images/rehab3.png',
      '/images/portfolio_images/rehab4.png'
    ],
    keyDetails: [
      
    ],
    specs: [
      { label: 'Discharge Restored', value: '+15% Flow Rate' },
      { label: 'Method', value: 'Chemical & Mechanical Surge' }
    ]
  },
  {
    id: 'mp-6',
    title: 'Downhole Dual-Camera CCTV Well Logging & Casing Inspection',
    client: 'Petron Refinery',
    location: 'Limay, Bataan',
    category: 'inspection',
    completionDate: 'Completed 2025',
    description: '',
    images: [
      '/images/cameraL/1c.png',
      '/images/cameraL/2c.png',
      '/images/cameraL/3c.png',
      '/images/cameraL/6c.png'
    ],
    keyDetails: [
      
    ],
    specs: [
      { label: 'Inspection Depth', value: '' },
      { label: 'Resolution', value: 'Dual 360° Rotational HD' }
    ]
  },
  {
    id: 'mp-7',
    title: 'Pipe Laying',
    client: 'SFWD',
    location: 'San Fernando, Pampanga',
    category: 'installation',
    completionDate: 'Completed 2026',
    description: 'Fabrication and installation of customized flanged carbon steel discharge piping header, complete with silent check valve, air release valve, pressure gauge assembly, and precision electromagnetic flow meter.',
    images: [
      '/images/pipeL/pipe1.png',
      '/images/pipeL/pipe2.png',
      '/images/pipeL/pipe3.png',
      '/images/pipeL/pipe4.png'
    ],
    keyDetails: [
      'Precision cutting, welding, and epoxy coating of flanged manifold piping',
      'Installation of stainless-steel non-slam dual-disc check valve',
      'Mounting of digital electromagnetic water flow meter with pulse transmitter',
      'Hydrostatic pressure testing at 150 PSI with zero leakage'
    ],
    specs: [
      { label: 'Piping Spec', value: '' },
      { label: 'Test Pressure', value: '' }
    ]
  },
  {
    id: 'mp-8',
    title: 'Constructions of New Deep Well in Poblacion, Calumpit, Bulacan',
    client: 'CAWADI',
    location: 'Calumpit, Bulacan',
    category: 'drilling',
    completionDate: 'Completed September 2026',
    description: 'CAWADI - Successfully carried out the construction of a new deep well designed to provide a reliable and sustainable water supply for the area.',
    images: [
      '/images/CalumpitWD.mp4',
    ],
    keyDetails: [
    
    ],
    specs: [
      { label: 'Equipment', value: 'Crawler Type - Rotary Drilling Machine' },
    ]
  },
  {
    id: 'mp-9',
    title: '3 Deep wells - Rehabilitation and Data Gathering of Existing Deep Well',
    client: 'Terra Solar',
    location: 'Nueva Ecija',
    category: 'rehabilitation',
    completionDate: 'Completed September 2026',
    description: 'Conducted rehabilitation works and comprehensive data gathering for an existing deep well to assess its current condition and performance. The activity focused on restoring well functionality while collecting essential well data to support proper evaluation, monitoring, and long-term operational planning.',
    images: [
      '/images/MinorProj/tera1.jpg',
      '/images/MinorProj/tera2.jpg',
      '/images/MinorProj/tera3.jpg',
      '/images/MinorProj/tera4.jpg',
      '/images/MinorProj/tera5.jpg',
      '/images/MinorProj/tera6.jpg'
    ],
    keyDetails: [
    
    ],
    specs: [
      { label: 'Discharge Restored', value: '+10% Flow Rate & Gathering Data of well' },
      { label: 'Method', value: '24hrs Test Pumping - Volumetric' }
    ]
  },
  
];

interface MinorCompletedProjectsProps {
  onBackToHome: () => void;
  onConsult: () => void;
}

export const MinorCompletedProjects: React.FC<MinorCompletedProjectsProps> = ({
  onBackToHome,
  onConsult
}) => {
  const [activeModalProject, setActiveModalProject] = useState<MinorProject | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  const openModal = (project: MinorProject, imageIdx: number = 0) => {
    setActiveModalProject(project);
    setActiveImageIndex(imageIdx);
  };

  const closeModal = () => {
    setActiveModalProject(null);
    setActiveImageIndex(0);
  };

  const nextImage = () => {
    if (!activeModalProject) return;
    setActiveImageIndex((prev) => (prev + 1) % activeModalProject.images.length);
  };

  const prevImage = () => {
    if (!activeModalProject) return;
    setActiveImageIndex((prev) => (prev - 1 + activeModalProject.images.length) % activeModalProject.images.length);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeModalProject) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModalProject]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 pt-36 pb-24 relative overflow-hidden flex flex-col" id="minor-projects-page">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-40" />
      <div className="absolute top-20 right-10 w-96 h-96 bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-10 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-8">
          <div className="space-y-2">
            <button
              onClick={onBackToHome}
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-[#FACC15] transition-colors uppercase tracking-wider group cursor-pointer"
              id="minor-back-home-button"
            >
              <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
              Back to Homepage
            </button>
            <div className="flex items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-yellow-400/10 border border-[#FACC15]/30 text-[#FACC15] rounded-full text-xs font-bold uppercase tracking-wider">
                <Layers className="w-3.5 h-3.5" />
                Completed Works Archive
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              Minor Completed <span className="text-[#FACC15]">Projects</span>
            </h1>
            <p className="text-slate-400 text-sm max-w-2xl font-medium leading-relaxed">
              Specialized in deep well drilling, repairs, rehabilitation, pump pull-out/servicing, downhole CCTV camera inspections, and electro-mechanical maintenance completed across the Philippines.
            </p>
          </div>
        </div>
      </div>

      {/* Projects List Container (Light Theme for high contrast readability) */}
      <div className="w-full bg-slate-50 py-16 md:py-20 px-4 md:px-8 border-y border-slate-200/50 shadow-inner relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch" id="minor-projects-grid">
            {MINOR_PROJECTS_DATA.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="bg-white border border-slate-200 hover:border-amber-400/80 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer"
                onClick={() => openModal(project, 0)}
                id={`minor-card-${project.id}`}
              >
                {/* Media Presentation Header */}
                <div>
                  <div className="relative aspect-video bg-slate-950 overflow-hidden">
                    {isVideoMedia(project.images[0]) ? (
                      <video
                        src={project.images[0]}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <img
                        src={project.images[0]}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

                    {/* Completion Badge */}
                    <div className="absolute top-3 right-3 bg-emerald-500/90 backdrop-blur-md text-white px-2.5 py-1 rounded-md text-[11px] font-bold flex items-center gap-1 shadow-sm">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {project.completionDate}
                    </div>

                    {/* Photo/Video count indicator */}
                    <div className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-md text-slate-200 px-2.5 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1.5 border border-slate-700/50">
                      {isVideoMedia(project.images[0]) ? (
                        <>
                          <Play className="w-3.5 h-3.5 text-[#FACC15] fill-[#FACC15]" />
                          Video
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5 text-[#FACC15]" />
                          {project.images.length} Photos
                        </>
                      )}
                    </div>

                    {/* Category tag */}
                    <div className="absolute bottom-3 left-3 bg-[#FACC15] text-slate-950 px-2.5 py-1 rounded-md text-[11px] font-extrabold uppercase tracking-wide">
                      {project.category}
                    </div>
                  </div>

                  {/* Thumbnail Row */}
                  {project.images.length > 1 && (
                    <div className="grid grid-cols-4 gap-1 p-1 bg-slate-900 border-b border-slate-200">
                      {project.images.slice(0, 4).map((img, i) => (
                        <div
                          key={img + i}
                          onClick={(e) => {
                            e.stopPropagation();
                            openModal(project, i);
                          }}
                          className="relative aspect-video rounded overflow-hidden cursor-pointer opacity-80 hover:opacity-100 transition-opacity border border-slate-800 hover:border-[#FACC15]"
                        >
                          {isVideoMedia(img) ? (
                            <div className="w-full h-full bg-slate-900 flex items-center justify-center">
                              <Play className="w-4 h-4 text-[#FACC15] fill-[#FACC15]" />
                            </div>
                          ) : (
                            <img
                              src={img}
                              alt=""
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                              loading="lazy"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Body Content */}
                  <div className="p-5 space-y-3.5">
                    <div className="flex items-center gap-3 text-xs text-slate-500 font-semibold">
                      <span className="flex items-center gap-1 text-slate-700 font-bold truncate">
                        <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        {project.client}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-slate-600 truncate">
                        <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        {project.location}
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-slate-900 group-hover:text-amber-600 transition-colors leading-snug line-clamp-2">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  {project.specs && project.specs[0] ? (
                    <div className="text-[11px] text-slate-500">
                      <span className="font-semibold text-slate-700">{project.specs[0].label}:</span> {project.specs[0].value}
                    </div>
                  ) : (
                    <div className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Successfully Delivered
                    </div>
                  )}

                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-slate-900 group-hover:text-amber-600 transition-colors">
                    View Photos & Details
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Need Similar Work CTA Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full mt-16 relative z-10">
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-2 text-center md:text-left relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-yellow-400/10 border border-[#FACC15]/20 text-[#FACC15] rounded-full text-xs font-bold uppercase tracking-wider">
              <Wrench className="w-3.5 h-3.5" />
              Emergency Repair & Maintenance Service
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Have an Existing Deep Well or Pump That Needs Service? or Needs New Deep Well Drilling?
            </h2>
            <p className="text-slate-400 text-sm max-w-xl font-medium">
              We provide rapid deployment for Water Drilling, Pump Pull-outs, Motor Rewinding, Borehole CCTV camera diagnosis, Chemical Rehabilitation, and urgent Mechanical Piping Repairs.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0 relative z-10">
            <button
              onClick={onConsult}
              className="bg-[#FACC15] hover:bg-yellow-500 text-slate-950 font-black text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-lg shadow-yellow-900/20 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer border-b-2 border-amber-600"
              id="minor-cta-consult-btn"
            >
              Request Service Assessment
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onBackToHome}
              className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition-colors flex items-center justify-center cursor-pointer border border-slate-700"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox / Full Details Modal */}
      {activeModalProject && createPortal(
        <AnimatePresence>
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto" id="minor-project-lightbox">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="fixed inset-0 bg-slate-950/85 backdrop-blur-md"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden z-10 my-auto flex flex-col max-h-[90vh]"
            >
              {/* Top Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/70">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#FACC15] text-slate-950 text-[11px] font-extrabold uppercase">
                    {activeModalProject.category}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    {activeModalProject.completionDate}
                  </span>
                </div>
                <button
                  onClick={closeModal}
                  className="p-1.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
                  id="close-modal-btn"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto space-y-6">
                {/* Main Large Image / Video Slider Area */}
                <div className="relative aspect-video sm:aspect-[16/10] bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 flex items-center justify-center">
                  {isVideoMedia(activeModalProject.images[activeImageIndex]) ? (
                    <video
                      key={activeModalProject.images[activeImageIndex]}
                      src={activeModalProject.images[activeImageIndex]}
                      autoPlay
                      loop
                      muted
                      controls
                      playsInline
                      className="max-w-full max-h-full object-contain"
                    />
                  ) : (
                    <img
                      src={activeModalProject.images[activeImageIndex]}
                      alt={`${activeModalProject.title} photo ${activeImageIndex + 1}`}
                      className="max-w-full max-h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  )}

                  {/* Prev/Next arrows */}
                  {activeModalProject.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/80 hover:bg-[#FACC15] text-white hover:text-slate-950 border border-slate-700 transition-all cursor-pointer z-10"
                        id="modal-prev-img"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/80 hover:bg-[#FACC15] text-white hover:text-slate-950 border border-slate-700 transition-all cursor-pointer z-10"
                        id="modal-next-img"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}

                  {/* Photo / Media Counter */}
                  <div className="absolute bottom-3 right-3 bg-slate-950/80 text-white text-xs px-3 py-1 rounded-full border border-slate-700 font-bold z-10">
                    {activeImageIndex + 1} / {activeModalProject.images.length}
                  </div>
                </div>

                {/* Thumbnail Strip */}
                {activeModalProject.images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                    {activeModalProject.images.map((img, i) => (
                      <button
                        key={img + i}
                        onClick={() => setActiveImageIndex(i)}
                        className={`relative w-20 h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                          activeImageIndex === i ? 'border-[#FACC15] scale-105 shadow-md' : 'border-slate-800 opacity-60 hover:opacity-100'
                        }`}
                      >
                        {isVideoMedia(img) ? (
                          <div className="w-full h-full bg-slate-900 flex items-center justify-center">
                            <Play className="w-3.5 h-3.5 text-[#FACC15] fill-[#FACC15]" />
                          </div>
                        ) : (
                          <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        )}
                      </button>
                    ))}
                  </div>
                )}

                {/* Project Details Info */}
                <div className="space-y-4 pt-2">
                  <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-400">
                    <span className="flex items-center gap-1.5 text-white font-bold">
                      <Building2 className="w-4 h-4 text-[#FACC15]" />
                      {activeModalProject.client}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1.5 text-slate-300">
                      <MapPin className="w-4 h-4 text-amber-400" />
                      {activeModalProject.location}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-black text-white leading-tight">
                    {activeModalProject.title}
                  </h2>

                  {/* Specs footer if available */}
                  {activeModalProject.specs && activeModalProject.specs.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {activeModalProject.specs.map((spec, sIdx) => (
                        <div key={sIdx} className="bg-slate-800/60 border border-slate-700/60 p-3 rounded-xl">
                          <span className="text-[10px] text-slate-400 uppercase font-bold block">{spec.label}</span>
                          <span className="text-xs text-white font-bold">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Modal Action */}
              <div className="p-4 border-t border-slate-800 bg-slate-950/80 flex flex-wrap gap-3 justify-end">
                <button
                  onClick={closeModal}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    closeModal();
                    onConsult();
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#FACC15] hover:bg-yellow-500 text-slate-950 text-xs font-black uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-colors"
                >
                  Inquire For Similar Job
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
};
