import Image from "next/image";
import Link from "next/link";

export const ReportHeaderLogo = () => (
  <Link href="/" className="cursor-pointer">
    <Image
      src="/logo/logo-large.svg"
      alt="Report Header Logo"
      width={90}
      height={33}
      priority
    />
  </Link>
);
