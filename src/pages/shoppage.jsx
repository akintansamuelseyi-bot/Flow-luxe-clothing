import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Footer from '../components/footer';
import Categories from '../components/categories';
import Navbar from '../components/navbar';

const Shoppage = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [location.pathname]);

  return (
    <div>
      <Navbar />
      <Categories />
      <Footer />
    </div>
  );
};

export default Shoppage;
