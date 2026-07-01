import { Outlet } from 'react-router';
import Header from './Header';
import Footer from './Footer';

export default function RootLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
