import "@/app/globals.css";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { MainMenu, MenuLink } from "@/components/simpleui";
import Image from "next/image";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: 'Tienda de Informática',
  description: 'Gestión de categorías, marcas y productos',
  manifest: '/manifest.json?v0.1'
};

export default function RootLayout({ children }) {
  return (
    <html
      suppressHydrationWarning
      lang="es"
      className="dark antialiased scrollbar-gutter-stable"
    >
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`} >

        <Header />

        <main className="mt-20 container mx-auto grow px-6 py-4">
          {children}
        </main>

        <Footer />

        <Toaster position="top-center" richColors theme="dark" />
      </body>
    </html>
  );
}

function Header() {

  return (
    <nav className="fixed top-0 z-50 px-2 w-full flex gap-2 items-center justify-between py-4  bg-slate-950/80 border-b border-slate-400/15 backdrop-blur-sm">
      <div className="bg-black rounded-full px-4">
        <Logo />
      </div>

      <div className="flex gap-2 items-center">
        <MainMenu>
          <MenuLink href="/categorias">Categorías</MenuLink>
          <MenuLink href="/marcas">Marcas</MenuLink>
          <MenuLink href="/productos">Productos</MenuLink>
        </MainMenu>
      </div>
    </nav>
  );
}

const Logo = () => (
  <Link
    href="/"
    className="flex gap-3 items-center">

    <Image
      src="/logo.svg"
      height={48}
      width={48}
      alt="Tienda de Informática Logo"
      loading="eager"
    />

    <span className="hidden sm:block self-center text-xl font-semibold whitespace-nowrap text-gray-900 dark:text-gray-100/80">
      Tienda de Informática
    </span>
  </Link>
)

async function Footer() {
  'use cache'
  return (
    <footer className="flex justify-between px-4 text-slate-500 bg-slate-200 dark:bg-slate-900 ">
      <div>&copy; Tienda de Informática</div>
      <p>{new Date().getFullYear()} </p>
    </footer>
  )
}
