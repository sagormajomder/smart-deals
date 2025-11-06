import { Outlet } from 'react-router';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

export default function RootLayout() {
  return (
    <div className='bg-[##D2D2D2] min-h-dvh grid grid-rows-[auto_1fr_auto]'>
      <Navbar />
      <Main>
        <Outlet />
      </Main>
      <Footer />
    </div>
  );
}

function Main({ children }) {
  return <main>{children}</main>;
}
