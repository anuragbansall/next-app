import Link from "next/link";

export default function Navbar() {
  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
    { href: "/products", label: "Products" },
  ];
  return (
    <nav className="flex justify-between items-center p-4 bg-neutral-900 text-white">
      <div className="text-lg font-semibold">My Website</div>
      <div className="space-x-4">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="hover:underline">
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
