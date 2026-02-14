import Link from "next/link";
import Image from "next/image";

export function VegenLogo() {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <Image 
        src="/carrot-icon.svg" 
        alt="Vegen"
        width={64}
        height={64}
        className="w-8 h-8"
      />
      <span className="font-serif text-2xl font-bold group-hover:text-primary!">
        Vegen
      </span>
    </Link>
  );
}