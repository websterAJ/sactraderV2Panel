import React from 'react';

interface FooterProps {
  type?: 'login' | 'checkout' | 'dashboard';
}

const Footer: React.FC<FooterProps> = ({ type = 'dashboard' }) => {
  if (type === 'login') {
    return (
      <>
        <div className="mt-12 text-center flex flex-col items-center">
          <p className="text-[10px] font-bold text-on-surface-variant/40 tracking-widest uppercase mb-4">
            Global Infrastructure • Secure Protocol • 256-bit AES
          </p>
          <div className="flex items-center justify-center space-x-6">
            <a className="text-xs font-bold text-on-surface-variant hover:text-primary transition-colors" href="#">Términos</a>
            <span className="w-1 h-1 rounded-full bg-outline-variant/30"></span>
            <a className="text-xs font-bold text-on-surface-variant hover:text-primary transition-colors" href="#">Privacidad</a>
            <span className="w-1 h-1 rounded-full bg-outline-variant/30"></span>
            <a className="text-xs font-bold text-on-surface-variant hover:text-primary transition-colors" href="#">Soporte</a>
          </div>
        </div>
        <footer className="fixed bottom-8 w-full px-12 hidden md:flex justify-between items-center pointer-events-none opacity-40">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-[10px] font-bold tracking-widest text-on-surface-variant uppercase">Network Live</span>
            </div>
            <span className="text-outline-variant/20 text-sm">|</span>
            <span className="text-[10px] font-bold tracking-widest text-on-surface-variant uppercase">Latency: 14ms</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold tracking-widest text-on-surface-variant uppercase">© 2024 SacTraders Terminal</span>
          </div>
        </footer>
      </>
    );
  }

  if (type === 'checkout') {
    return (
      <footer className="max-w-7xl mx-auto px-8 py-12 border-t border-outline-variant/10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 opacity-40 grayscale">
            <img alt="SacTraders Logo" className="h-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDosGHHX9oIRkcwAuWetsY7OT-W0B1oq35zWCYhkedtmdgDfnEmrRXaPmznR7LM8GTZyD-aFFqDdoOibnOmBE9q3y-lKKT9RA7RlJlHINBKMGotnkCvJDkGwM7O-fyRRcSD5PwhSYL8UFNh-Gg0S8Pv5iSWS8jRzmwApIkeQOhdguGyBFn4bhrK60HniJj_Qc5_ZiXkALQ1Gy0sdNf-t9vBBd6hLI1w7CYQU8JgABhITBPBg3j8usEKN8xVlkimNlIuyOFF9qH5oUo" />
            <span className="font-bold text-sm tracking-tighter">SacTraders</span>
          </div>
          <div className="flex gap-8 text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">
            <a className="hover:text-primary transition-colors" href="#">Términos</a>
            <a className="hover:text-primary transition-colors" href="#">Privacidad</a>
            <a className="hover:text-primary transition-colors" href="#">Soporte</a>
          </div>
          <div className="flex items-center gap-2 text-on-surface-variant">
            <span className="material-symbols-outlined text-[16px]">lock</span>
            <span className="text-[12px]">Pago Seguro Encriptado</span>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="w-full bg-[#0a0e14]">
      <div className="max-w-7xl mx-auto px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold tracking-widest uppercase text-on-surface-variant/50">
        <div className="flex items-center gap-6">
          <span>© 2024 SacTraders Elite</span>
          <span className="hidden md:inline">|</span>
          <span>Academia de Trading Institucional</span>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 bg-surface-container rounded-full border border-outline-variant/5">
          <span className="flex h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_#9cff93]"></span>
          <span className="text-primary/80">Servidor Conectado</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
