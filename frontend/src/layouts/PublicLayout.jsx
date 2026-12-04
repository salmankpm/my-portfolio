import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Preloader from '../components/Preloader';
import CustomCursor from '../components/CustomCursor';
import { usePortfolio } from '../context/PortfolioContext';

export default function PublicLayout() {
  const { profile, settings } = usePortfolio();

  return (
    <div className="min-h-screen flex flex-col bg-white text-charcoal">
      <Preloader enabled={settings?.enablePreloader !== false} />
      <CustomCursor enabled={settings?.enableCustomCursor !== false} />
      <Navbar fullName={profile?.fullName || 'Salman Faris'} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer profile={profile} settings={settings} />
    </div>
  );
}
