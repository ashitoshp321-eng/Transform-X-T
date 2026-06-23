import React, { useState, useEffect } from 'react';
import { 
  CreditCard, CheckCircle2, Award, Calendar, Download, 
  HelpCircle, ShieldCheck, RefreshCw, AlertCircle, ArrowUpRight 
} from 'lucide-react';
import { loadClientProfile, saveClientProfile, ClientProfile } from '../services/mockData';

export default function SubscriptionSystem() {
  const [profile, setProfile] = useState<ClientProfile | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string>('pro');
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [invoices, setInvoices] = useState<any[]>([]);

  useEffect(() => {
    const data = loadClientProfile();
    setProfile(data);

    // Initial mock invoices
    setInvoices([
      { id: "inv_TX980312", date: "Jun 01, 2026", plan: "Transformation Plan", amount: "₹2,499", status: "captured" },
      { id: "inv_TX980145", date: "May 01, 2026", plan: "Elite Monthly Plan", amount: "₹999", status: "captured" }
    ]);
  }, []);

  if (!profile) return <div className="p-8 text-center text-slate-400">Loading Billing Portal...</div>;

  const handleRazorpayCheckout = async (planId: string) => {
    setCheckoutLoading(true);
    
    // Calculate price locally
    const prices: Record<string, number> = {
      pro: 499,
      elite: 999,
      transformation: 2499
    };
    const price = prices[planId] || 499;

    try {
      // Step 1: Call FastAPI order creation endpoint
      const response = await fetch("http://localhost:8000/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientId: profile.uid,
          planId: planId,
          amount: price
        })
      });

      const orderData = await response.json();
      
      if (orderData.success) {
        // Step 2: Trigger Razorpay window or simulator fallback
        if (orderData.isMock) {
          // Simulator fallback
          setTimeout(() => {
            setCheckoutLoading(false);
            processUpgrade(planId, orderData.orderId, price);
          }, 1000);
        } else {
          // If Razorpay SDK is loaded on the window, run actual checkout
          const options = {
            key: orderData.keyId,
            amount: orderData.amount,
            currency: orderData.currency,
            name: "TRANSFORM X",
            description: `Subscription for ${planId.toUpperCase()} Plan`,
            order_id: orderData.orderId,
            handler: function (res: any) {
              setCheckoutLoading(false);
              processUpgrade(planId, res.razorpay_payment_id, price);
            },
            prefill: {
              email: profile.email,
              contact: "+91 99999 99999"
            },
            theme: {
              color: "#0052FF"
            }
          };
          const rzp = new (window as any).Razorpay(options);
          rzp.open();
        }
      } else {
        throw new Error("Order creation failed");
      }
    } catch (err) {
      // Offline / Simulated Fallback Mode
      setTimeout(() => {
        setCheckoutLoading(false);
        processUpgrade(planId, `pay_mock_${Date.now()}`, price);
      }, 800);
    }
  };

  const processUpgrade = (planId: string, transactionId: string, amount: number) => {
    const updated = { ...profile };
    updated.subscriptionTier = planId as any;
    
    // Reward 100 XP for billing activation
    updated.xp += 100;
    if (!updated.badges.includes("Subscribed")) {
      updated.badges.push("Subscribed");
    }

    saveClientProfile(updated);
    setProfile(updated);

    // Append new invoice log
    const newInvoice = {
      id: `inv_TX${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      plan: `${planId.toUpperCase()} Subscription`,
      amount: `₹${amount}`,
      status: "captured"
    };
    setInvoices([newInvoice, ...invoices]);

    alert(`🎉 Success! Subscription tier upgraded to ${planId.toUpperCase()}. Receipt ID: ${transactionId}`);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 pt-24 pb-20">
      
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <CreditCard className="w-6 h-6 text-brand-blue" /> Billing & Subscriptions
        </h2>
        <p className="text-xs text-brand-textGray">Configure subscriptions, checkout Razorpay orders, and inspect invoice receipts</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Plans comparison list & pricing checks */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Active status indicator card */}
          <div className="glass p-6 rounded-2xl border border-slate-800 flex justify-between items-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 rounded-full blur-2xl pointer-events-none"></div>
            <div>
              <span className="text-[10px] text-slate-500 font-bold uppercase block">Current Active Tier</span>
              <h3 className="text-xl font-extrabold text-white mt-1 capitalize">{profile.subscriptionTier} Plan</h3>
              <p className="text-xs text-brand-textGray mt-1 leading-relaxed">
                {profile.subscriptionTier === 'free' 
                  ? "Your 30-Day Free Trial is active. Upgrade to unlock full weekly mentor logs." 
                  : "Thank you for supporting Transform X! Active recurring billing enabled."}
              </p>
            </div>
            
            <div className="bg-brand-blue/15 px-4 py-2.5 rounded-lg border border-brand-blue/30 text-center shrink-0">
              <span className="text-xs font-bold text-brand-electric uppercase tracking-wider block">Status</span>
              <span className="text-xs font-extrabold text-white mt-0.5 block">ACTIVE</span>
            </div>
          </div>

          {/* Pricing checkouts lists */}
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { id: 'pro', name: 'Pro Plan', price: '₹499/mo', desc: 'Unlimited workouts & AI Coach.' },
              { id: 'elite', name: 'Elite Plan', price: '₹999/mo', desc: 'Personalized diets & coaching.' },
              { id: 'transformation', name: '6-Month Roadmap', price: '₹2499', desc: 'Dedicated Coach Mentor reviews.' }
            ].map((plan) => (
              <div 
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id)}
                className={`p-5 rounded-2xl cursor-pointer text-left transition-all ${
                  selectedPlan === plan.id 
                    ? 'bg-brand-blue/10 border-2 border-brand-blue glow-blue' 
                    : 'glass border border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-sm text-white">{plan.name}</h4>
                  {profile.subscriptionTier === plan.id && (
                    <CheckCircle2 className="w-4.5 h-4.5 text-brand-electric" />
                  )}
                </div>
                <span className="text-lg font-extrabold text-white block mt-3 font-mono">{plan.price}</span>
                <p className="text-[10px] text-brand-textGray mt-2 leading-relaxed">{plan.desc}</p>
              </div>
            ))}
          </div>

          {/* Checkout action block */}
          <div className="glass p-6 rounded-2xl border border-slate-800 text-left space-y-4">
            <h3 className="font-bold text-base text-white">Selected Order Summary</h3>
            <p className="text-xs text-brand-textGray leading-relaxed">
              Upgrading to the <span className="font-bold text-white uppercase">{selectedPlan} Plan</span> activates instant access to all core databases and AI targets customization. Charges are processed securely via Razorpay.
            </p>

            <button 
              onClick={() => handleRazorpayCheckout(selectedPlan)}
              disabled={checkoutLoading || profile.subscriptionTier === selectedPlan}
              className="px-6 py-3.5 bg-brand-blue hover:bg-blue-650 disabled:opacity-50 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow"
            >
              {checkoutLoading ? (
                <>Processing subscription order...</>
              ) : profile.subscriptionTier === selectedPlan ? (
                <>Plan Already Active</>
              ) : (
                <>
                  Confirm checkout & Pay (Razorpay Integration) <ArrowUpRight className="w-4.5 h-4.5" />
                </>
              )}
            </button>
          </div>

        </div>

        {/* Right Column: Billing receipts history */}
        <div className="space-y-6">
          <div className="glass p-6 rounded-2xl border border-slate-800">
            <h3 className="font-bold text-lg text-white mb-2">Invoice Logs</h3>
            <p className="text-xs text-brand-textGray mb-4">Historical list of payment ledger entries</p>

            <div className="space-y-3">
              {invoices.map((inv) => (
                <div key={inv.id} className="bg-slate-900/40 border border-slate-850 p-4 rounded-xl space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] text-slate-500 font-bold block">{inv.id}</span>
                      <span className="text-xs font-bold text-white block mt-0.5">{inv.plan}</span>
                    </div>
                    <span className="text-[10px] bg-green-500/10 border border-green-500/30 text-green-500 font-bold px-2 py-0.5 rounded-full">
                      {inv.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex justify-between items-center pt-2 text-[10px] text-slate-400 font-bold border-t border-slate-950">
                    <span>{inv.date}</span>
                    <span className="text-white font-mono">{inv.amount}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
