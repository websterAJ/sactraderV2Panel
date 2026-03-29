import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BottomNav from '../components/BottomNav';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col selection:bg-primary/30 relative">
      <Header />

      <main className="flex-grow pb-24 lg:pb-12">
        <div className="max-w-6xl mx-auto px-6 py-12 lg:py-20">
          {/* Hero Section */}
          <section className="text-center mb-16 lg:mb-24 space-y-8">
            <div className="flex justify-center mb-8">
              <img
                alt="SacTraders Official Logo"
                className="h-24 md:h-32 lg:h-40 object-contain neon-glow"
                src="https://lh3.googleusercontent.com/aida/ADBb0ui-P0F4qPo1WQgGBuXQw2SY1-vLIQDV1MRRTFQ0zwKhW_nvqG9X7lWT13Rjie7UG3-BMizWHRdeWbPrw6Ok6xgWLa7nTB_7Mbb6SJKmWW5aKGgdCqHaMRIZL7CHy1MsushuJWBK2JVONNPE_JHKs5_Q0xelrqD2U0ZmgO4xtl0q27lR1OOmLXaM5k6Aj1Btiw4V2imjJt55fCSgCDPkwGHn2vpdn0yF6TgTxT24qjFrwQQ2M_d9AVfsHdo6tnXZp9KHaBbEDw4Jbg"
              />
            </div>
            <p className="text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto font-light leading-relaxed">
              Accede a tus salas de aprendizaje especializado y domina los mercados con estrategias de nivel institucional.
            </p>
          </section>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Sala Pre-Análisis */}
            <div
              onClick={() => navigate('/room/pre-analysis')}
              className="group cursor-pointer relative rounded-[2rem] bg-surface-container overflow-hidden transition-all duration-500 hover:translate-y-[-8px] hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-outline-variant/5"
            >
              <div className="aspect-[16/10] overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent z-10"></div>
                <img
                  alt="Pre-Analysis Environment"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[0.2] group-hover:grayscale-0"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmhv0i_dwnQcUKz3hRCicmmlpcyCcx9JnIDZSu1WUrrNxfLZrKZwc6PgR49AAczMotW9Ag0dXmR8qgGF08jdagojgfeFiu2yZftVjbH5l7Dn8QyJ8_-LsfUsVQjiltLjRnjTnjebcILjKTZBAkglQH_xjNpM8kVkPaZNgUfQbRXAigzcdXRIjifiTgx6xE2a_p-4HBiAVVhzRlUwlXFn2tD9dwI6YFdxnnZ0gNFpgv8RzCDqIrGZkzmoIvsq-p6bc3hPT4bnmJ4JQ"
                />
                <div className="absolute top-6 left-6 z-20">
                  <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary text-on-primary text-[10px] font-black uppercase tracking-widest">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-on-primary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-on-primary"></span>
                    </span>
                    En Vivo
                  </span>
                </div>
              </div>
              <div className="p-8 lg:p-10 space-y-6 relative z-20">
                <div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-on-surface mb-3 tracking-tight">Sala Pre-Análisis</h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    Sesiones estratégicas antes de la apertura del mercado. Analizamos estructuras, liquidez y posibles escenarios operativos del día.
                  </p>
                </div>
                <button className="w-full py-4 rounded-xl bg-surface-container-highest text-primary font-bold border border-primary/20 hover:bg-primary hover:text-on-primary transition-all duration-300 flex items-center justify-center gap-2 group/btn">
                  ENTRAR
                  <span className="material-symbols-outlined group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                </button>
              </div>
            </div>

            {/* Sala Post-Análisis */}
            <div
              onClick={() => navigate('/room/post-analysis')}
              className="group cursor-pointer relative rounded-[2rem] bg-surface-container overflow-hidden transition-all duration-500 hover:translate-y-[-8px] hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-outline-variant/5"
            >
              <div className="aspect-[16/10] overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent z-10"></div>
                <img
                  alt="Post-Analysis Archive"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[0.2] group-hover:grayscale-0"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKqGe9ON8YDVo3gRcd3IYdTL9czginA2XOX_AMNytncLfcAtdI-Jz6cuUaODl4A6dewJ-WgJcZx194dW90E6hHp43BfEucJ8QUJgnwWvUerNqDQ4LomdPYE7IIFtJ-ugn1pbrizfXkQBIKq7WVPAUPrWEIv2jv4fizpwb91eh0G-Prk0D2ii_mYQfuvUEzovRUC5vQoKv5sagsLmzYybzFGL96wzvd5gVGCqauP0-OKnqMw1ONLNTE1QzaGIjn7CMq667A408ZJsQ"
                />
                <div className="absolute top-6 left-6 z-20">
                  <span className="px-3 py-1 rounded-full bg-surface-container-highest/80 backdrop-blur-md text-on-surface-variant text-[10px] font-black uppercase tracking-widest border border-outline-variant/20">
                    Grabaciones
                  </span>
                </div>
              </div>
              <div className="p-8 lg:p-10 space-y-6 relative z-20">
                <div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-on-surface mb-3 tracking-tight">Sala Post-Análisis</h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    Repaso de las operaciones ejecutadas. Biblioteca completa de sesiones pasadas para reforzar conceptos y estudiar el histórico.
                  </p>
                </div>
                <button className="w-full py-4 rounded-xl bg-surface-container-highest text-on-surface font-bold border border-outline-variant/20 hover:border-primary/50 transition-all duration-300 flex items-center justify-center gap-2 group/btn">
                  VER GRABACIONES
                  <span className="material-symbols-outlined text-primary group-hover/btn:scale-110 transition-transform">play_circle</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
};

export default Dashboard;
