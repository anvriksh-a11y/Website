import React from 'react';

interface RegistrationBadgesProps {
  variant?: 'footer' | 'light';
}

const REGISTRATIONS = [
  {
    name: 'MCA Registered LLP',
    subtitle: 'Ministry of Corporate Affairs',
    logo: '/images/registrations/mca-india.svg',
    alt: 'Ministry of Corporate Affairs Government of India Logo',
    href: 'https://www.mca.gov.in/',
    title: 'Registered LLP under Ministry of Corporate Affairs (MCA), Govt. of India',
  },
  {
    name: 'GST Registered',
    subtitle: 'Goods & Services Tax • India',
    logo: '/images/registrations/gst-india.png',
    alt: 'Goods and Services Tax India Official Logo',
    href: 'https://www.gst.gov.in/',
    title: 'Registered under Goods and Services Tax (GST), Govt. of India',
  },
  {
    name: 'MSME Udyam Registered',
    subtitle: 'Ministry of MSME • India',
    logo: '/images/registrations/msme-india.svg',
    alt: 'Ministry of Micro, Small and Medium Enterprises Official Logo',
    href: 'https://udyamregistration.gov.in/',
    title: 'Registered Enterprise under Udyam MSME, Ministry of MSME, Govt. of India',
  },
];

const RegistrationBadges: React.FC<RegistrationBadgesProps> = ({ variant = 'light' }) => {
  const isFooter = variant === 'footer';

  return (
    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
      {REGISTRATIONS.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          title={item.title}
          className={
            isFooter
              ? 'inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 transition-all group'
              : 'inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#F4F7EE] hover:bg-[#E3EDE0] border border-[#D5E1CE] shadow-2xs transition-all hover:-translate-y-0.5 group'
          }
        >
          <span
            className={`shrink-0 rounded-lg bg-white flex items-center justify-center overflow-hidden border ${
              isFooter ? 'h-7 w-10 px-1 border-white/20' : 'h-8 w-11 px-1 border-[#D5E1CE]'
            }`}
          >
            <img
              src={item.logo}
              alt={item.alt}
              className="max-h-full max-w-full object-contain"
              loading="lazy"
            />
          </span>
          <span className="text-left leading-tight">
            <span
              className={`block font-bold ${
                isFooter ? 'text-[11px] text-white' : 'text-xs text-[#141912] group-hover:text-[#003D2B]'
              }`}
            >
              {item.name}
            </span>
            {!isFooter && (
              <span className="block text-[10px] font-medium text-[#4E5B49]">
                {item.subtitle}
              </span>
            )}
          </span>
        </a>
      ))}
    </div>
  );
};

export default RegistrationBadges;
