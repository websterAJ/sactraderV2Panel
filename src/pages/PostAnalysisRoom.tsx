import React from 'react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';

const PostAnalysisRoom: React.FC = () => {
  return (
    <div className="text-on-surface selection:bg-primary/30 min-h-screen flex flex-col">
      <Header type="dashboard" userName="MCHARAEL" />

      <main className="flex-grow container mx-auto px-6 py-10 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Primary Bento Card */}
          <section className="lg:col-span-8 space-y-6">
            <div className="bg-surface-container rounded-3xl overflow-hidden shadow-2xl border border-outline-variant/5">
              {/* Image Header Section */}
              <div className="relative h-96 w-full">
                <img
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQKHjhQppZA4q6oz7bkggzGGqH85qiv8SbBY-WCZTCJ64VdVYUtBK5_Ew8D1w9-aM_pPgj176YKl0aUER_HajInK-oKZuxa4P66ru8K6P5Psl8VaRwKopv9E43GwzbbQZNXLOdKZ6FscEcFXg-72HNDdtfrbMH7D2j7i0lXgWvHLoOHH9sAWAs5Y5FxeknkEa--ZVvCiBu6TTEHORB4Px6kTnOEHI1Fy-zejvdzCKHYokOTt6ydhtWh7szlammvvzOWloGYEB3tj4"
                  alt="Post-Analysis Trading Terminal"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/20 to-transparent"></div>
                <div className="absolute bottom-8 left-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full mb-4">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                    <span className="text-[10px] font-bold text-primary tracking-widest uppercase">LIVE RECAP</span>
                  </div>
                  <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-on-surface mb-2">ANÁLISIS POST-MERCADO</h1>
                  <p className="text-lg text-on-surface-variant font-medium">Sesión técnica diaria</p>
                </div>
              </div>

              {/* Description Section */}
              <div className="p-10">
                <div className="max-w-2xl">
                  <h2 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined">analytics</span>
                    Acerca de esta sala
                  </h2>
                  <p className="text-on-surface-variant leading-relaxed text-lg">
                    Repaso exhaustivo de las operaciones ejecutadas durante el día. Analizamos el cumplimiento de las proyecciones, errores cometidos y lecciones clave para reforzar la estrategia institucional.
                  </p>
                </div>

                {/* Pulse Indicator / Extra Metadata */}
                <div className="mt-12 pt-8 border-t border-outline-variant/10 flex flex-wrap gap-8">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-on-surface-variant uppercase tracking-widest mb-1">Estrategia</span>
                    <span className="text-sm font-semibold">SMC & Orderblocks</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-on-surface-variant uppercase tracking-widest mb-1">Frecuencia</span>
                    <span className="text-sm font-semibold">Diaria</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-on-surface-variant uppercase tracking-widest mb-1">Nivel</span>
                    <span className="text-sm font-semibold">Institucional</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Right Column: Sidebar Bento Cards */}
          <aside className="lg:col-span-4 space-y-6">
            {/* User Info Bento */}
            <div className="bg-surface-container rounded-3xl p-8 border border-outline-variant/5 shadow-xl">
              <h3 className="text-xs font-bold text-on-surface-variant tracking-[0.2em] uppercase mb-8 flex items-center justify-between">
                INFORMACIÓN DEL USUARIO
                <span className="material-symbols-outlined text-sm opacity-50">verified_user</span>
              </h3>

              <div className="space-y-6 mb-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-surface-container-highest flex items-center justify-center border border-outline-variant/10">
                    <span className="material-symbols-outlined text-primary">person</span>
                  </div>
                  <div>
                    <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">Username</p>
                    <p className="text-base font-bold text-on-surface">mcharael</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-surface-container-highest flex items-center justify-center border border-outline-variant/10">
                    <span className="material-symbols-outlined text-primary">badge</span>
                  </div>
                  <div>
                    <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">Nombre Completo</p>
                    <p className="text-base font-bold text-on-surface">Alexander Torres</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-surface-container-highest flex items-center justify-center border border-outline-variant/10">
                    <span className="material-symbols-outlined text-primary">alternate_email</span>
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">Email</p>
                    <p className="text-sm font-bold text-on-surface truncate">alexander.torres@trader.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-surface-container-highest flex items-center justify-center border border-outline-variant/10">
                    <span className="material-symbols-outlined text-primary">call</span>
                  </div>
                  <div>
                    <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">Teléfono</p>
                    <p className="text-base font-bold text-on-surface">+1 (555) 0123-456</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-outline-variant/10">
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-widest mb-2">Estado de Membresía</p>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-error-container/20 border border-error-container/30 rounded-lg">
                    <span className="w-1.5 h-1.5 rounded-full bg-error animate-pulse"></span>
                    <span className="text-xs font-black text-error tracking-wider uppercase">Inactivo</span>
                  </div>
                </div>
              </div>

              {/* Renew Action */}
              <button className="w-full bg-[#00FF41] text-on-primary-fixed py-5 rounded-2xl font-black text-sm tracking-widest uppercase flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(0,255,65,0.2)] hover:shadow-[0_0_40px_rgba(0,255,65,0.4)] transition-all duration-500 active:scale-[0.98]">
                RENOVAR PLAN
                <span className="material-symbols-outlined text-xl">rocket_launch</span>
              </button>
            </div>

            {/* Support Priority Floating Element */}
            <button className="w-full bg-surface-container-highest border border-primary/20 hover:border-primary/50 text-on-surface py-5 rounded-2xl flex items-center justify-center gap-3 group transition-all duration-300">
              <span className="material-symbols-outlined text-primary group-hover:animate-bounce">support_agent</span>
              <span className="text-xs font-bold tracking-[0.15em] uppercase">SOPORTE PRIORITARIO</span>
            </button>
          </aside>
        </div>
      </main>

      <BottomNav />

      {/* Support FAB for desktop */}
      <div className="hidden md:block fixed bottom-8 right-8 z-40">
        <button className="bg-primary text-on-primary-fixed w-14 h-14 rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(156,255,147,0.3)] hover:scale-110 active:scale-90 transition-all duration-300">
          <span className="material-symbols-outlined fill-1">help_center</span>
        </button>
      </div>
    </div>
  );
};

export default PostAnalysisRoom;
