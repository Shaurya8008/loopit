import React from 'react';
import { SignUp } from '@clerk/clerk-react';
import { Recycle } from 'lucide-react';
import FloatingParticles from '../../components/FloatingParticles';
import ScrollReveal from '../../components/ScrollReveal';
import { useT } from '../../utils/theme';

const SignUpPage = () => {
    const { isDark, t } = useT();

    return (
        <div className="min-h-[85vh] flex flex-col items-center justify-center relative py-8">
            {isDark && <FloatingParticles particleCount={40} particleSize={1} particleOpacity={0.2} particleColor="#34d399" mouseGravity="repel" mouseInfluence={60} />}

            <ScrollReveal>
                <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-xl shadow-emerald-500/30">
                        <Recycle size={28} />
                    </div>
                    <h1 className={`text-2xl font-black tracking-tight ${t('text-white', 'text-stone-900')}`}>Join Loop<span className="text-teal-500">It</span></h1>
                    <p className={`text-sm font-medium mt-2 ${t('text-white/40', 'text-stone-500')}`}>Create your account to start recycling</p>
                </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
                <div className="flex justify-center">
                    <SignUp
                        routing="hash"
                        afterSignUpUrl="/role-select"
                        appearance={{
                            elements: {
                                rootBox: 'w-full max-w-md',
                                card: `rounded-3xl shadow-2xl border ${isDark ? 'bg-stone-900 border-white/10' : 'bg-white border-stone-200'}`,
                                headerTitle: `font-black ${isDark ? 'text-white' : 'text-stone-900'}`,
                                headerSubtitle: `${isDark ? 'text-white/40' : 'text-stone-500'}`,
                                formFieldLabel: `text-xs font-bold ${isDark ? 'text-white/50' : 'text-stone-600'}`,
                                formFieldInput: `rounded-xl border ${isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-stone-50 border-stone-200'}`,
                                formButtonPrimary: 'bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl font-bold shadow-lg hover:shadow-xl',
                                socialButtonsBlockButton: `rounded-xl border font-bold ${isDark ? 'bg-white/5 border-white/10 text-white hover:bg-white/10' : 'bg-white border-stone-200 hover:bg-stone-50'}`,
                                footerActionLink: 'text-emerald-500 font-bold',
                                dividerLine: isDark ? 'bg-white/10' : 'bg-stone-200',
                                dividerText: `text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-white/20' : 'text-stone-400'}`,
                            },
                        }}
                    />
                </div>
            </ScrollReveal>
        </div>
    );
};

export default SignUpPage;
