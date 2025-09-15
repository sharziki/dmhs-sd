import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24">
      <div className="text-center">
        <div className="mx-auto mb-8 h-64 w-64 overflow-hidden rounded-full border border-white/10">
          <Image 
            src="/placeholder-hero.jpg" 
            alt="404 Error" 
            width={256} 
            height={256} 
            className="h-full w-full object-cover opacity-50"
          />
        </div>
        
        <h1 className="text-6xl font-bold text-white mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-white mb-4">Page Not Found</h2>
        <p className="text-neutral-300 mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. 
          Let&apos;s get you back on track.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/" 
            className="relative inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold"
          >
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-500 via-fuchsia-500 to-indigo-500 animate-aura" />
            <span className="relative text-white">Go Home</span>
          </Link>
          
          <Link 
            href="/contact" 
            className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm text-white/90 hover:bg-white/10 transition"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
