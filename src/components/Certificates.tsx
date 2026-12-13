import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { X, Maximize2 } from 'lucide-react';
import { certificates } from '../data/certificates';
import type { Certification } from '../types/portfolio';

const Certificates = () => {
  const [selected, setSelected] = useState<Certification | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected && dialog && !dialog.open) dialog.showModal();
    if (!selected && dialog?.open) dialog.close();
  }, [selected]);

  return (
    <section id="certificates" className="py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Professional <span className="gradient-text">Certifications</span></h2>
          <div className="h-1 bg-linear-to-r from-primary to-secondary w-20 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={false}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <article className="group glass rounded-2xl overflow-hidden h-full">
                <button className="certificate-preview" type="button" aria-label={`Preview certificate: ${cert.title}`} onClick={() => setSelected(cert)}>
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={cert.image} 
                    alt={cert.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Maximize2 className="text-white" size={32} />
                  </div>
                </div>
                </button>
                <div className="p-6">
                  <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{cert.title}</h3>
                  <p className="text-sm text-text-muted/70">{cert.issuer}</p>
                  <p className="text-xs mt-2">{cert.date}</p>
                  {cert.verificationUrl && <a className="certificate-verify" href={cert.verificationUrl} target="_blank" rel="noreferrer">Verify credential ↗</a>}
                </div>
              </article>
            </motion.div>
          ))}
        </div>
      </div>

      <dialog ref={dialogRef} className="certificate-dialog" aria-label="Certificate preview" onCancel={() => setSelected(null)} onClose={() => setSelected(null)} onClick={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
        <button className="case-close certificate-close" type="button" aria-label="Close certificate preview" onClick={() => setSelected(null)}><X size={19} /></button>
        {selected && <>
          <img src={selected.image} alt={selected.alt} className="certificate-full-image" />
          <a className="text-action" href={selected.image} download>Download certificate image</a>
        </>}
      </dialog>
    </section>
  );
};

export default Certificates;
