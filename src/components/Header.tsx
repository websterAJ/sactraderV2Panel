import React from 'react';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  type?: 'minimal' | 'full' | 'dashboard';
  title?: string;
  userName?: string;
  userAvatar?: string;
}

const Header: React.FC<HeaderProps> = ({ type = 'full', userName, userAvatar }) => {
  const navigate = useNavigate();

  if (type === 'minimal') {
    return (
      <header className="flex justify-between items-center w-full px-8 py-8 max-w-7xl mx-auto sticky top-0 z-50 bg-gradient-to-b from-surface to-transparent">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <img alt="SacTraders White Logo" className="h-8" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRrO2A8yyKFmgADjWRROmb8Jp6moLg0Sg7Hdr4oWbw4AQsvaGxc8IOUB-VTavGSrK3lUBhUF-yTStR4Nh67_nZfjMV0nwAY-e_50F7uu83pA-fNMH9jsk9Oj-tIkSXQ5xvV0wuDArTG2yGFx6vtPmbMKDD2b6sExf-GmctwkKkFuWiABrrhT2k5XidTtu8F5WLPvxYPxKtjfrA8viWiGr8_jF9YNtugrp1FDflyeWCqo-rgbOans4b5ahffXbCeb81cvHfBX2SGdg" />
          <span className="text-xl font-extrabold tracking-tight text-on-surface">SacTraders</span>
        </div>
        <button
          onClick={() => navigate(-1)}
          className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 group"
        >
          <span className="material-symbols-outlined text-[20px] group-hover:-translate-x-1 transition-transform">arrow_back</span>
          <span className="text-sm font-medium">Volver</span>
        </button>
      </header>
    );
  }

  if (type === 'dashboard') {
    return (
      <header className="flex items-center justify-between px-6 py-4 w-full sticky top-0 z-50 bg-[#0a0e14]">
        <div className="flex items-center gap-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-[#a8abb3] hover:text-[#9cff93] transition-colors duration-300 active:scale-95 group"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
            <span className="font-['Plus_Jakarta_Sans'] font-bold text-sm tracking-tight">VOLVER ATRÁS</span>
          </button>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] text-[#a8abb3] font-medium uppercase tracking-widest">Bienvenido de nuevo</p>
            <h2 className="text-[#f1f3fc] font-bold text-sm tracking-tight">Hola!, {userName}</h2>
          </div>
          <div className="relative group">
            <div className="w-10 h-10 rounded-full bg-surface-container-highest border border-outline-variant/20 flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:border-primary/50 shadow-[0_0_20px_rgba(156,255,147,0.05)]">
              <img alt={userName} className="w-full h-full object-cover" src={userAvatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuANvnOZCvMHuUbQfpi7JbZD88aWAOX6zI0C_t9y8MxqpRmq2qsT16p9z-OprVAIoy7GSiQ_PDugJ3p3PGs-38N5Kzk7wf59QmSF6_KHGgRB0YiNE7N4g5tD59z-fkl5J9HP9Ka6bSNNSU8fML5feFOO5tkyQM20fibT-0sf0ZP0KaUlitR9om8kHQSAxH1EErVK2l4hgoxDtV61UNzrkczIjX9suSSi9ZLwXwYZSKo-XSxeRgWIOBjPIgxmQq_dqk4kDmurmCryxMM"} />
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-primary border-2 border-background rounded-full"></div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#44484f]/20 to-transparent"></div>
      </header>
    );
  }

  return (
    <header className="w-full top-0 z-50 bg-gradient-to-b from-[#0f141a] to-transparent">
      <div className="flex items-center justify-between px-8 py-6 w-full max-w-7xl mx-auto">
        <div className="flex-1"></div>
        <div className="flex-shrink-0 flex justify-center cursor-pointer" onClick={() => navigate('/')}>
          <img
            className="h-8 md:h-10 object-contain"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAq7gJFSeHzGWs_Q5MKTRGgmwbWgVbx7kjei_VHaCIU55CHuX9wqt56lSnSlyFw0CO4k1t-F8RWuF0Sr7q0JDssRRBnip4PftErKqW5UvIvs6obLLSfaBwSv9TobkPEYNNLNFip2XbqLeYtsAy3HbRF8Il9MrzWKwtHcA6iB5ztq4USMLXyHKth1gaDfaznvMyF7Be1fCkm5KtKtmZCXRowuacqHoInC9PITpYnEl7-vSuavZGybjSq-PlQnup4G1DUV6rTfDoka5w"
            alt="SacTraders logo"
          />
        </div>
        <div className="flex-1 flex justify-end">
          <button
            onClick={() => navigate('/login')}
            className="flex items-center gap-2 text-[#a8abb3] font-['Plus_Jakarta_Sans'] tracking-[-0.02em] font-bold hover:text-[#9cff93] transition-colors duration-300 active:scale-95 transition-transform"
          >
            <span>Cerrar Sesión</span>
            <span className="material-symbols-outlined">logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
