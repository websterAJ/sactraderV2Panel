import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const planId = searchParams.get('plan') || 'annual';
  const [paymentMethod, setPaymentMethod] = useState<'manual' | 'card'>('manual');

  const plans: Record<string, { name: string; price: string; period: string }> = {
    monthly: { name: 'Plan Mensual', price: '$157.00', period: 'USD / Mes' },
    quarterly: { name: 'Plan Trimestral', price: '$399.00', period: 'USD / Trimestre' },
    semiannual: { name: 'Plan Semestral', price: '$699.00', period: 'USD / Semestre' },
    annual: { name: 'Acceso Anual', price: '$1199.00', period: 'USD / Año' },
  };

  const selectedPlan = plans[planId] || plans.annual;

  const handleConfirmPayment = () => {
    // In a real app, this would process the payment or notify the backend
    navigate('/dashboard');
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen selection:bg-primary selection:text-on-primary">
      <Header type="minimal" />

      <main className="max-w-5xl mx-auto px-6 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Section: Subscription Summary */}
        <section className="lg:col-span-5 space-y-6">
          <div className="flex flex-col gap-2 mb-4">
            <h2 className="text-2xl font-bold tracking-tight text-on-surface">Resumen de la Suscripción</h2>
            <p className="text-on-surface-variant text-sm">Revisa los detalles de tu plan profesional antes de continuar.</p>
          </div>

          <div className="bg-surface-container rounded-xl p-8 shadow-[40px_0_40px_rgba(156,255,147,0.01)] border border-outline-variant/5">
            <div className="flex justify-between items-start mb-8">
              <div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest mb-3">Plan Pro Terminal</span>
                <h3 className="text-3xl font-extrabold text-on-surface tracking-tighter">{selectedPlan.name}</h3>
              </div>
              <div className="text-right">
                <div className="text-primary text-3xl font-black">{selectedPlan.price}</div>
                <div className="text-on-surface-variant text-[11px] font-medium uppercase tracking-wider">{selectedPlan.period}</div>
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-outline-variant/10">
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant text-sm">Próximo cobro</span>
                <span className="text-on-surface font-semibold text-sm">12 Oct, 2025</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant text-sm">Estado de cuenta</span>
                <span className="text-on-surface font-semibold text-sm">Activo tras pago</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant text-sm">Impuestos (VAT 0%)</span>
                <span className="text-on-surface font-semibold text-sm">$0.00</span>
              </div>
            </div>

            <div className="mt-8 p-4 bg-surface-container-low rounded-xl flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-[20px]">verified_user</span>
              <p className="text-[12px] text-on-surface-variant leading-relaxed">
                Tu suscripción incluye acceso a todas las señales de trading, análisis de mercado avanzado y soporte prioritario 24/7.
              </p>
            </div>
          </div>
        </section>

        {/* Right Section: Payment Methods */}
        <section className="lg:col-span-7 space-y-6">
          <div className="flex flex-col gap-2 mb-4">
            <h2 className="text-2xl font-bold tracking-tight text-on-surface">Métodos de Pago</h2>
            <p className="text-on-surface-variant text-sm">Selecciona tu forma de pago preferida.</p>
          </div>

          {/* Payment Toggle */}
          <div className="bg-surface-container-low p-1.5 rounded-xl flex gap-1 mb-8">
            <button
              onClick={() => setPaymentMethod('manual')}
              className={`flex-1 py-3 px-4 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-all ${paymentMethod === 'manual' ? 'bg-surface-container text-primary' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
              <span className="material-symbols-outlined text-[20px]">account_balance_wallet</span>
              Pago Manual
            </button>
            <button
              onClick={() => setPaymentMethod('card')}
              className={`flex-1 py-3 px-4 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-all ${paymentMethod === 'card' ? 'bg-surface-container text-primary' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
              <span className="material-symbols-outlined text-[20px]">credit_card</span>
              Pago con Tarjeta
            </button>
          </div>

          {/* Manual Payment Details */}
          {paymentMethod === 'manual' ? (
            <div className="space-y-6">
              {/* Zelle Section */}
              <div className="bg-surface-container rounded-xl p-6 border border-outline-variant/5">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 rounded-full bg-[#6d1ed4]/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[#6d1ed4]">bolt</span>
                  </div>
                  <h4 className="text-lg font-bold text-on-surface">Zelle</h4>
                </div>
                <div className="space-y-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest px-1">Correo Electrónico</label>
                    <div className="flex items-center gap-2 bg-surface-container-low p-3 rounded-xl group hover:bg-surface-container-high transition-all">
                      <span className="text-on-surface font-medium text-sm flex-1 truncate">pagosactraders@gmail.com</span>
                      <button className="p-2 hover:bg-primary/10 rounded-lg text-primary transition-colors flex items-center gap-2">
                        <span className="text-[11px] font-bold uppercase">Copiar</span>
                        <span className="material-symbols-outlined text-[18px]">content_copy</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Western Union Section */}
              <div className="bg-surface-container rounded-xl p-6 border border-outline-variant/5">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 rounded-full bg-[#ffcc00]/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[#ffcc00]">public</span>
                  </div>
                  <h4 className="text-lg font-bold text-on-surface">Western Union</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest px-1">Nombre Completo</label>
                    <div className="flex items-center gap-2 bg-surface-container-low p-3 rounded-xl group hover:bg-surface-container-high transition-all">
                      <span className="text-on-surface font-medium text-sm flex-1 truncate">Osmel Eduardo Garcia Moreno</span>
                      <button className="p-2 hover:bg-primary/10 rounded-lg text-primary transition-colors">
                        <span className="material-symbols-outlined text-[18px]">content_copy</span>
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest px-1">Documento / ID</label>
                    <div className="flex items-center gap-2 bg-surface-container-low p-3 rounded-xl group hover:bg-surface-container-high transition-all">
                      <span className="text-on-surface font-medium text-sm flex-1 truncate">43058613</span>
                      <button className="p-2 hover:bg-primary/10 rounded-lg text-primary transition-colors">
                        <span className="material-symbols-outlined text-[18px]">content_copy</span>
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 md:col-span-2">
                    <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest px-1">Ubicación</label>
                    <div className="flex items-center gap-2 bg-surface-container-low p-3 rounded-xl group hover:bg-surface-container-high transition-all">
                      <span className="text-on-surface font-medium text-sm flex-1 truncate">Dallas, Texas, USA</span>
                      <button className="p-2 hover:bg-primary/10 rounded-lg text-primary transition-colors">
                        <span className="material-symbols-outlined text-[18px]">content_copy</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-surface-container rounded-xl p-8 border border-outline-variant/5 text-center py-20">
              <span className="material-symbols-outlined text-4xl mb-4 opacity-20">credit_card</span>
              <p className="text-on-surface-variant">La pasarela de pago con tarjeta se abrirá en una ventana segura.</p>
            </div>
          )}

          {/* Action Area */}
          <div className="pt-8 space-y-4">
            <button
              onClick={handleConfirmPayment}
              className="w-full py-5 rounded-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-black text-lg tracking-tight hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_20px_40px_rgba(0,252,64,0.15)] flex items-center justify-center gap-3"
            >
              Confirmar Pago
              <span className="material-symbols-outlined font-bold">arrow_forward</span>
            </button>
            <p className="text-center text-[12px] text-on-surface-variant px-8 leading-relaxed">
              Al confirmar, enviaremos los detalles a tu correo. Deberás adjuntar el comprobante de pago en el siguiente paso para activar tu cuenta.
            </p>
          </div>
        </section>
      </main>

      <Footer type="checkout" />
    </div>
  );
};

export default Checkout;
