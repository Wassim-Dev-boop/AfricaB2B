import Header from './Header';
import Footer from './Footer';

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-[#0A0A0F] text-[#F5F0E8]">
      <Header />
      <main className="relative">{children}</main>
      <Footer />
    </div>
  );
}
