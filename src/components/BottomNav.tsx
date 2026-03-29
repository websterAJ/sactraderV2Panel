import React from 'react';
import { NavLink } from 'react-router-dom';

const BottomNav: React.FC = () => {
  return (
    <nav className="fixed bottom-0 left-0 w-full lg:hidden bg-[#0a0e14]/80 backdrop-blur-3xl flex justify-around items-center px-4 pb-8 pt-4 z-50 rounded-t-[24px] border-t border-[#44484f]/15 shadow-[0_-8px_40_rgba(0,255,65,0.04)]">
      <NavLink
        to="/dashboard"
        className={({ isActive }) =>
          `flex flex-col items-center justify-center rounded-2xl px-5 py-2 active:scale-90 transition-all duration-200 ${isActive ? 'bg-[#9cff93]/10 text-[#9cff93]' : 'text-[#a8abb3]'}`
        }
      >
        <span className="material-symbols-outlined">school</span>
        <span className="font-['Plus_Jakarta_Sans'] text-[10px] uppercase tracking-widest font-bold mt-1">Cursos</span>
      </NavLink>
      <NavLink
        to="/explore"
        className={({ isActive }) =>
          `flex flex-col items-center justify-center px-5 py-2 active:bg-[#151a21] transition-colors active:scale-90 duration-200 ${isActive ? 'text-[#9cff93]' : 'text-[#a8abb3]'}`
        }
      >
        <span className="material-symbols-outlined">search</span>
        <span className="font-['Plus_Jakarta_Sans'] text-[10px] uppercase tracking-widest font-bold mt-1">Explorar</span>
      </NavLink>
      <NavLink
        to="/social"
        className={({ isActive }) =>
          `flex flex-col items-center justify-center px-5 py-2 active:bg-[#151a21] transition-colors active:scale-90 duration-200 ${isActive ? 'text-[#9cff93]' : 'text-[#a8abb3]'}`
        }
      >
        <span className="material-symbols-outlined">forum</span>
        <span className="font-['Plus_Jakarta_Sans'] text-[10px] uppercase tracking-widest font-bold mt-1">Social</span>
      </NavLink>
      <NavLink
        to="/profile"
        className={({ isActive }) =>
          `flex flex-col items-center justify-center px-5 py-2 active:bg-[#151a21] transition-colors active:scale-90 duration-200 ${isActive ? 'text-[#9cff93]' : 'text-[#a8abb3]'}`
        }
      >
        <span className="material-symbols-outlined">person</span>
        <span className="font-['Plus_Jakarta_Sans'] text-[10px] uppercase tracking-widest font-bold mt-1">Perfil</span>
      </NavLink>
    </nav>
  );
};

export default BottomNav;
