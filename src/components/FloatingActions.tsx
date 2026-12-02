import { useEffect, useState } from 'react';
import { ArrowUp, ImagePlus, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { telHref, waLink } from '../lib/utils';
import { WhatsAppIcon } from './ui/Icons';

export default function FloatingActions() {
  const { settings, whatsappNumber, isOwner, openOwner } = useStore();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Contact stack — the phone number stays visible on every screen */}
      <div className="fixed bottom-5 left-4 z-40 flex flex-col items-start gap-3 sm:left-6">
        {isOwner && (
          <button
            type="button"
            onClick={() => openOwner('add')}
            className="flex h-12 items-center gap-2 rounded-full bg-gold-400 px-5 text-sm font-semibold text-ink shadow-[0_15px_40px_-10px_rgba(200,170,120,0.55)] transition hover:bg-gold-300"
          >
            <ImagePlus className="size-5" /> إضافة صور
          </button>
        )}
        <a
          href={waLink(whatsappNumber, 'السلام عليكم، أتواصل معكم من خلال موقع حبيب الزوالي.')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="تواصل معنا عبر واتساب"
          title="واتساب"
          className="grid size-14 place-items-center rounded-full border border-white/10 bg-ink-700 text-ivory shadow-[0_15px_40px_-10px_rgba(0,0,0,0.7)] transition duration-300 hover:border-transparent hover:bg-[#1faa59]"
        >
          <WhatsAppIcon className="size-6" />
        </a>
        <a
          href={telHref(settings.phone)}
          aria-label={`اتصل بالمحل على الرقم ${settings.phone}`}
          className="flex h-14 items-center gap-3 rounded-full bg-ivory pe-5 ps-2 text-ink shadow-[0_20px_50px_-12px_rgba(0,0,0,0.85)] transition duration-300 hover:bg-white"
        >
          <span className="soft-pulse grid size-10 place-items-center rounded-full bg-ink text-gold-300">
            <Phone className="size-[18px]" />
          </span>
          <span className="flex flex-col items-start leading-tight">
            <span className="text-[10px] text-ink/55">اتصل بنا الآن</span>
            <span dir="ltr" className="text-[15px] font-extrabold tracking-wide">
              {settings.phone}
            </span>
          </span>
        </a>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="العودة إلى الأعلى"
        className={`fixed bottom-5 right-4 z-40 grid size-12 place-items-center rounded-full border border-white/15 bg-ink/80 text-ivory/80 backdrop-blur transition-all duration-500 hover:border-gold-400/60 hover:text-gold-200 sm:right-6 ${showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}
      >
        <ArrowUp className="size-5" />
      </button>
    </>
  );
}
