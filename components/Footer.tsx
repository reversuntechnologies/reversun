import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail } from "lucide-react";
import Year from "@/components/Year";
import { EMAIL, MSME_NUMBER } from "@/lib/site";

// Worked out again once a day; Year then uses the visitor's own date.
async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function Footer() {
  return (
    <footer className="siteFooter">
      <p className="footerContact">
        <a href={`mailto:${EMAIL}`}><Mail size={20} aria-hidden="true" />{EMAIL}</a>
      </p>
      <div className="footerSun">
        <Link href="/" className="footerName" aria-label="Reversun home">
          <Image src="/reversun-logo.svg" alt="Reversun" width={784} height={100} />
        </Link>
        <ul className="footerLinks">
          <li><Link href="/product/presenza">PRESENZA</Link></li>
          <li><Link href="/product/quanbit">QuanBit</Link></li>
          <li><Link href="/product#tokenbudget">Token Budget</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/contact">Contact</Link></li>
          <li><Link href="/privacy">Privacy</Link></li>
        </ul>
        <p className="footerNote">
          <Image src="/msme-logo.svg" alt="MSME" width={62} height={27} />
          <span>MSME registered: {MSME_NUMBER}</span>
          <span>&copy; <Year built={await currentYear()} /> Reversun, Chennai, India</span>
        </p>
      </div>
    </footer>
  );
}
