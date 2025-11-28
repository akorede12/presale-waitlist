import { ReactNode } from 'react';
import Image from 'next/image';

interface PageLayoutProps {
  children: ReactNode;
  showFooter?: boolean;
  className?: string;
}

export default function PageLayout({
  children,
  showFooter = true,
  className = ''
}: PageLayoutProps) {

  return (
    <div className={`relative w-full min-h-screen text-white flex flex-col overflow-hidden ${className}`}>
      {/* Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none -z-10 mix-blend-overlay">
        <Image
          src="/noise.svg"
          height={2000}
          width={1440}
          className="w-full h-full object-cover"
          alt="noise"
        />
      </div>

      {/* Horizontal divider */}
      <div className="relative z-10 w-full px-6 md:px-10 lg:px-[100px] mb-12">
        <hr className="border-t border-white/10" />
      </div>

      {/* Content */}
      <div className="relative flex-1 flex flex-col">
        {children}
      </div>
    </div>
  );
}
