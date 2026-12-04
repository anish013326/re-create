import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../../data/organization';

export default function WhatsAppCTA({
  label = 'Post Your Details on WhatsApp',
  message = '',
  variant = 'primary',
  className = '',
}) {
  const encoded = encodeURIComponent(message);
  const href = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encoded}`;

  const styles =
    variant === 'gold'
      ? 'bg-[#db995a] hover:bg-[#c98442] text-[#00382e]'
      : variant === 'outline'
        ? 'bg-white hover:bg-emerald-50 text-[#004c3f] border border-[#004c3f]/30'
        : 'bg-[#004c3f] hover:bg-[#00382e] text-white';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm sm:text-base font-semibold no-underline transition-colors shadow-sm ${styles} ${className}`}
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
