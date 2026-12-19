import { CONTACT_INFO } from '../data/services';

interface LogoMarkProps {
  size?: 'sm' | 'md' | 'lg';
  ring?: boolean;
}

export function LogoMark({ size = 'md', ring = false }: LogoMarkProps) {
  const dimension =
    size === 'sm' ? 'w-8 h-8 rounded-lg' : size === 'lg' ? 'w-11 h-11 rounded-xl' : 'w-9 h-9 rounded-lg';

  return (
    <span
      className={`${dimension} relative inline-flex shrink-0 overflow-hidden bg-orange-600 ${
        ring ? 'ring-1 ring-white/40' : ''
      }`}
    >
      <img
        src={CONTACT_INFO.logoImage}
        alt="Logo resmi Gett Life"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover object-[50%_72%] scale-[1.28]"
      />
    </span>
  );
}
