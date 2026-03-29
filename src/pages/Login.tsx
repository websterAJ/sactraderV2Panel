import React from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

const Login: React.FC = () => {
  const navigate = useNavigate();

  const handleTelegramLogin = () => {
    // Simulate login and redirect to subscription selection or dashboard
    navigate('/plans');
  };

  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen flex flex-col items-center justify-center overflow-hidden relative">
      {/* Subtle Background Pattern Overlay */}
      <div className="fixed inset-0 bg-pattern pointer-events-none"></div>

      {/* Ambient Light Effects */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-primary/10 rounded-full blur-[150px] pointer-events-none"></div>

      {/* Main Login Canvas */}
      <main className="relative z-10 w-full max-w-md px-6 flex flex-col items-center py-12">
        {/* Logo Section */}
        <div className="mb-16 text-center flex flex-col items-center w-full">
          <div className="relative flex items-center justify-center mb-6 w-full">
            {/* Outer Glow */}
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-150"></div>
            {/* Logo Container */}
            <div className="relative bg-transparent rounded-3xl p-4 flex items-center justify-center">
              <img
                alt="SacTraders Official Logo"
                className="w-full h-auto max-w-[280px] object-contain mx-auto"
                src="https://lh3.googleusercontent.com/aida/ADBb0ujDd4-sJatp9EMwBW0cIX8f9Dbl_K9aSH_INCXFsR4-3vpblUvbkuOf6AH68hMoJDeHFclnGBSyfXvL8DLXFKec6R3qaOOC6NN5o_4T-wJDWIosC0-AIxjGOYteTf-od6khuaXkkxktwmiVDyjAVCTlz7WLuU0p4eTipw1gccCogxDM9NugwkN-DgJO5AYUm7bQ064zjuIG7ItJNIUNbK04RlJCXGpGpxfTTjSIh7xve7oDoPsIkCuoEU1eCoBY8wX-TTQMOsK2pw"
              />
            </div>
          </div>
          <p className="text-on-surface-variant font-medium tracking-wide opacity-80 uppercase text-xs mt-4">
            The Obsidian Pulse of Trading
          </p>
        </div>

        {/* Bento Login Card */}
        <div className="w-full glass-card rounded-3xl p-8 border border-outline-variant/10 neon-glow mx-auto">
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-xl font-bold text-on-surface tracking-tight mb-2">Bienvenido de nuevo</h2>
              <p className="text-on-surface-variant text-sm">Accede a tu terminal de trading institucional</p>
            </div>

            {/* Primary CTA: Telegram Login */}
            <button
              onClick={handleTelegramLogin}
              className="w-full group relative overflow-hidden bg-gradient-to-tr from-primary to-primary-container p-[1px] rounded-full transition-transform active:scale-95 duration-200"
            >
              <div className="bg-surface-container-lowest group-hover:bg-transparent rounded-full py-4 px-6 flex items-center justify-center transition-colors duration-300">
                <div className="flex items-center space-x-3 text-primary group-hover:text-on-primary-container transition-colors font-bold tracking-tight">
                  <span className="material-symbols-outlined text-2xl">send</span>
                  <span>Iniciar sesión con Telegram</span>
                </div>
              </div>
            </button>
          </div>
        </div>

        <Footer type="login" />
      </main>
    </div>
  );
};

export default Login;
