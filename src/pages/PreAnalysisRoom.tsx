import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PreAnalysisRoom: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      <Header type="dashboard" userName="MCHARAEL" />

      <main className="flex-grow container mx-auto px-6 py-12 lg:py-16">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Featured Room Card */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-6">
            <div className="relative group overflow-hidden rounded-3xl bg-surface-container-low border border-outline-variant/10 shadow-2xl">
              <div className="aspect-[16/10] relative">
                <img
                  alt="Análisis Pre-Mercado"
                  className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjdboR7cp4eX0SGxXZXHFskYyuwpYszo_dP2gMDDOWQ-7a08ZN7UnnCGxXayuS9y-dNyQPG5zwWZPj942XmmZTyivgNS3rCt6ZMMcnYCFDAMWgUl_pAwCKASsJzOkzFzaj-1rXZIinsqjfZcCBoagDIH6EvDOeZqP17fxBej7i4xfn_XT64gV0dtx8h9Y8QiszYIGNck1Se_sAGZre9It2mknCZYQhtgbZwxJpNClvB9HzSBEayxEfhcjLaeqeJkO74KuGJA3j2lM"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
                {/* Logo & Brand Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-12">
                  <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full w-fit">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                    <span className="text-[10px] font-bold text-primary tracking-widest uppercase">Live Now</span>
                  </div>
                  <h1 className="text-4xl lg:text-5xl font-extrabold text-on-surface tracking-tighter mb-2">
                    ANÁLISIS <span className="text-primary neo-glow">PRE-MERCADO</span>
                  </h1>
                  <div className="flex items-center gap-3">
                    <div className="text-xl font-bold text-on-surface/90 font-headline tracking-tighter">SacTraders</div>
                    <div className="h-4 w-px bg-outline-variant/30"></div>
                    <p className="text-on-surface-variant font-medium text-sm">Sesión técnica diaria</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Descriptive Bento Cell below image */}
            <div className="p-8 rounded-3xl bg-surface-container border border-outline-variant/10">
              <h3 className="text-lg font-bold text-on-surface mb-4">Acerca de esta sala</h3>
              <p className="text-on-surface-variant leading-relaxed font-normal">
                Únete a la sesión de pre-apertura donde analizamos los niveles clave de liquidez, sesgo direccional y posibles escenarios operativos antes del toque de campana. Preparación institucional para traders de alto rendimiento.
              </p>
            </div>
          </div>

          {/* Right Column: User Info Bento Card */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-6">
            <div className="p-8 rounded-3xl bg-surface-container border border-outline-variant/10 shadow-lg relative overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
              {/* Subtle Glow Ornament */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-extrabold tracking-tight text-on-surface uppercase">Información del Usuario</h3>
                  <span className="material-symbols-outlined text-on-surface-variant">verified_user</span>
                </div>
                <div className="space-y-6">
                  {/* Info Item */}
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-60">Usuario</span>
                    <span className="text-on-surface font-semibold text-lg">mcharael</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-60">Nombre Completo</span>
                    <span className="text-on-surface font-semibold text-lg">Alexander Torres</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-60">Correo Electrónico</span>
                    <span className="text-on-surface/80 font-medium text-base truncate">alexander20012@hotmail.com</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-60">Teléfono</span>
                    <span className="text-on-surface/80 font-medium text-base">04123082432</span>
                  </div>
                  <div className="pt-4 flex items-center justify-between">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-60">Estado</span>
                      <div className="mt-1 px-3 py-1 bg-error-dim/10 border border-error-dim/20 rounded-full inline-flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-error-dim"></span>
                        <span className="text-[11px] font-extrabold text-error-dim uppercase">Inactivo</span>
                      </div>
                    </div>
                    <button className="group flex flex-col items-end gap-1">
                      <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-60">Plan</span>
                      <span className="text-primary font-bold text-sm tracking-tight border-b border-primary/20 group-hover:border-primary transition-all uppercase">RENOVAR PLAN</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Call to Action */}
            <button className="w-full py-5 rounded-2xl bg-gradient-to-r from-primary to-primary-container text-on-primary font-extrabold text-sm tracking-widest uppercase shadow-[0_10px_30px_rgba(0,252,64,0.15)] hover:shadow-[0_15px_40px_rgba(0,252,64,0.25)] hover:-translate-y-1 active:scale-95 transition-all duration-300">
              Soporte Prioritario
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PreAnalysisRoom;
