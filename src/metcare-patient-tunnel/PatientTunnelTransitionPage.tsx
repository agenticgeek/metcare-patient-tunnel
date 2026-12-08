import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ChevronLeft } from 'lucide-react';
import { patientCopy } from './copy';
import './patientTunnel.css';
import { PATIENT_TUNNEL_ROUTES } from './routes';
import { PatientTunnelDecor } from './PatientTunnelShared';
import BookingCalendar from './BookingCalendar';
import { useLanguage } from './i18n';
import LanguageSwitcher from './LanguageSwitcher';

function FloatingBubbles() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * 100 + '%', 
            y: Math.random() * 100 + '%', 
            scale: Math.random() * 0.5 + 0.5,
            opacity: 0 
          }}
          animate={{ 
            y: [null, '-20%', '120%'],
            x: [null, (Math.random() - 0.5) * 50 + '%'],
            opacity: [0, 0.1, 0.1, 0]
          }}
          transition={{ 
            duration: Math.random() * 10 + 10, 
            repeat: Infinity, 
            ease: 'linear',
            delay: Math.random() * 10
          }}
          className="absolute h-64 w-64 rounded-full bg-cherry/5 blur-[80px]"
        />
      ))}
    </div>
  );
}

export default function PatientTunnelTransitionPage() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const c = patientCopy[lang].transition;

  return (
    <div className="patient-tunnel-root relative flex min-h-screen flex-col items-center justify-center px-3 py-24 sm:px-5 md:px-10 overflow-hidden">
      <PatientTunnelDecor />
      <LanguageSwitcher />
      <FloatingBubbles />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30, filter: 'blur(10px)' }}
        animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="patient-tunnel-glass w-full max-w-2xl rounded-[3rem] border border-white/20 px-4 py-10 text-center sm:p-10 shadow-[0_32px_128px_-16px_rgba(43,21,23,0.15)] md:p-16"
      >
        <motion.div
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200, damping: 15 }}
          className="mx-auto mb-10 flex h-20 w-20 items-center justify-center rounded-full bg-cherry text-snow shadow-xl shadow-cherry/30"
        >
          <CheckCircle2 className="h-10 w-10" />
        </motion.div>

        <h1 className="mb-6 font-heading text-3xl font-semibold leading-tight text-cherry md:text-5xl">
          {c.title}
        </h1>

        <p className="mx-auto mb-6 max-w-md text-base font-light italic leading-relaxed text-cherry/60 md:text-lg">
          {c.bodyIntro}
        </p>

        <div className="mb-6 space-y-3 text-left">
          {c.bodyItems.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-4 rounded-2xl border border-cherry/8 bg-cherry/5 px-5 py-3.5"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cherry text-[0.65rem] font-bold text-snow shadow-md shadow-cherry/20">
                {i + 1}
              </span>
              <span className="text-sm font-medium text-cherry/80 md:text-base">{item}</span>
            </motion.div>
          ))}
        </div>

        <div className="mb-8 mt-10 h-[1px] w-24 bg-cherry/10 mx-auto" />

        {/* Booking straight after form 1: the calendar is shown, no extra click. */}
        <h2 className="mb-6 font-heading text-xl font-semibold text-cherry sm:text-2xl md:text-3xl">
          {c.bookTitle}
        </h2>
        <BookingCalendar title={c.bookTitle} />
      </motion.div>
      
      <button
        onClick={() => navigate(PATIENT_TUNNEL_ROUTES.home)}
        className="mt-12 group flex items-center gap-3 text-sm font-bold tracking-[0.25em] text-cherry/40 transition-colors hover:text-cherry"
      >
        <ChevronLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
        {c.backHome}
      </button>
    </div>
  );
}
