import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';

const SubscriptionSelection: React.FC = () => {
  const navigate = useNavigate();

  const handleSubscribe = (planId: string) => {
    navigate(`/checkout?plan=${planId}`);
  };

  return (
    <div className="text-on-surface selection:bg-primary selection:text-on-primary min-h-screen flex flex-col relative overflow-hidden">
      <Header />

      <main className="flex-grow flex flex-col items-center justify-center px-6 py-12 md:py-20 max-w-7xl mx-auto w-full relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16 space-y-4 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-[-0.04em] text-on-surface">
            Elige tu camino al <span className="text-primary italic">Éxito</span>
          </h1>
          <p className="text-on-surface-variant text-lg font-medium leading-relaxed">
            Accede a herramientas de trading institucionales y análisis en tiempo real. Domina los mercados con SacTraders.
          </p>
        </div>

        {/* Bento Grid Subscription Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {/* Plan Mensual */}
          <div className="bg-surface-container rounded-xl p-8 flex flex-col justify-between border border-outline-variant/10 hover:border-primary/20 transition-all duration-500 group">
            <div>
              <div className="flex justify-between items-start mb-6">
                <span className="p-3 rounded-2xl bg-surface-container-highest text-primary">
                  <span className="material-symbols-outlined">calendar_month</span>
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2">Plan Mensual</h3>
              <p className="text-on-surface-variant text-sm mb-8">Flexibilidad total mes a mes para traders activos.</p>
            </div>
            <div>
              <div className="mb-8">
                <span className="text-4xl font-black text-on-surface tracking-tighter">$157</span>
                <span className="text-on-surface-variant text-sm ml-1 uppercase font-bold tracking-widest">USD</span>
              </div>
              <button
                onClick={() => handleSubscribe('monthly')}
                className="w-full py-4 rounded-full bg-surface-container-highest text-on-surface font-bold hover:bg-primary hover:text-on-primary transition-all duration-300 active:scale-95"
              >
                Suscribirme
              </button>
            </div>
          </div>

          {/* Plan Trimestral */}
          <div className="bg-surface-container-high rounded-xl p-8 flex flex-col justify-between border border-outline-variant/10 relative overflow-hidden group">
            <div className="absolute top-4 right-4 bg-primary/10 text-primary text-[10px] font-black px-3 py-1 rounded-full border border-primary/20 uppercase tracking-widest">
              Ahorra $72
            </div>
            <div>
              <div className="flex justify-between items-start mb-6">
                <span className="p-3 rounded-2xl bg-surface-container-highest text-primary">
                  <span className="material-symbols-outlined">auto_awesome_motion</span>
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2">Plan Trimestral</h3>
              <p className="text-on-surface-variant text-sm mb-8">El equilibrio perfecto entre compromiso y valor.</p>
            </div>
            <div>
              <div className="mb-8">
                <span className="text-4xl font-black text-on-surface tracking-tighter">$399</span>
                <span className="text-on-surface-variant text-sm ml-1 uppercase font-bold tracking-widest">USD</span>
              </div>
              <button
                onClick={() => handleSubscribe('quarterly')}
                className="w-full py-4 rounded-full bg-surface-container-highest text-on-surface font-bold hover:bg-primary hover:text-on-primary transition-all duration-300 active:scale-95"
              >
                Suscribirme
              </button>
            </div>
          </div>

          {/* Plan Semestral (Popular) */}
          <div className="glass-card rounded-xl p-8 flex flex-col justify-between border border-primary/30 relative shadow-[0_0_40px_rgba(156,255,147,0.05)] scale-105 z-10 group">
            <div className="absolute top-4 right-4 bg-primary text-on-primary text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
              Ahorra $243
            </div>
            <div>
              <div className="flex justify-between items-start mb-6">
                <span className="p-3 rounded-2xl bg-primary text-on-primary">
                  <span className="material-symbols-outlined fill-1">rocket_launch</span>
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2">Plan Semestral</h3>
              <p className="text-on-surface-variant text-sm mb-8">Nuestra opción más equilibrada para crecimiento constante.</p>
            </div>
            <div>
              <div className="mb-8">
                <span className="text-5xl font-black text-on-surface tracking-tighter neon-glow">$699</span>
                <span className="text-on-surface-variant text-sm ml-1 uppercase font-bold tracking-widest">USD</span>
              </div>
              <button
                onClick={() => handleSubscribe('semiannual')}
                className="w-full py-4 rounded-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-black uppercase tracking-wider shadow-[0_10px_30px_rgba(0,252,64,0.2)] hover:shadow-[0_15px_40px_rgba(0,252,64,0.3)] transition-all duration-300 active:scale-95"
              >
                Suscribirme
              </button>
            </div>
          </div>

          {/* Plan Anual */}
          <div className="bg-surface-container rounded-xl p-8 flex flex-col justify-between border border-outline-variant/10 group relative">
            <div className="absolute top-4 right-4 bg-primary/10 text-primary text-[10px] font-black px-3 py-1 rounded-full border border-primary/20 uppercase tracking-widest">
              Ahorra $685
            </div>
            <div>
              <div className="flex justify-between items-start mb-6">
                <span className="p-3 rounded-2xl bg-surface-container-highest text-primary">
                  <span className="material-symbols-outlined">workspace_premium</span>
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2">Plan Anual</h3>
              <p className="text-on-surface-variant text-sm mb-8">Máximo compromiso, máxima rentabilidad y soporte élite.</p>
            </div>
            <div>
              <div className="mb-8">
                <span className="text-4xl font-black text-on-surface tracking-tighter">$1199</span>
                <span className="text-on-surface-variant text-sm ml-1 uppercase font-bold tracking-widest">USD</span>
              </div>
              <button
                onClick={() => handleSubscribe('annual')}
                className="w-full py-4 rounded-full bg-surface-container-highest text-on-surface font-bold hover:bg-primary hover:text-on-primary transition-all duration-300 active:scale-95"
              >
                Suscribirme
              </button>
            </div>
          </div>
        </div>

        {/* Trust Badges & Secure Payment */}
        <div className="mt-20 flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-3xl">verified_user</span>
            <span className="text-sm font-bold tracking-widest uppercase">Seguridad 256-bit</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-3xl">payments</span>
            <span className="text-sm font-bold tracking-widest uppercase">Múltiples Pagos</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-3xl">support_agent</span>
            <span className="text-sm font-bold tracking-widest uppercase">Soporte 24/7</span>
          </div>
        </div>
      </main>

      <footer className="py-12 text-center text-on-surface-variant text-xs font-medium tracking-widest uppercase">
        © 2024 SacTraders Trading Ecosystem. Todos los derechos reservados.
      </footer>

      {/* Image Placeholders for context background */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-primary/5 blur-[150px] rounded-full"></div>
      </div>
    </div>
  );
};

export default SubscriptionSelection;
