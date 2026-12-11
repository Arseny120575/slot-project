import { Link, Route, Routes } from 'react-router-dom';
import CatalogPage from './pages/CatalogPage.jsx';
import OrganizationPage from './pages/OrganizationPage.jsx';
import BookingsPage from './pages/BookingsPage.jsx';

export default function App() {
  return (
    <>
      <header className="header"><div className="shell header-inner">
        <Link className="brand" to="/">Слот<span>.</span></Link>
        

        <nav>
          <Link to="/bookings" style={{ marginRight: '24px' }}>Все записи</Link>
          <Link to="/">Каталог организаций</Link>
        </nav>
        
      </div></header>
      
      <main className="shell main">
        <Routes>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/organizations/:id" element={<OrganizationPage />} />
          <Route path="/bookings" element={<BookingsPage />} />
          <Route path="*" element={<section><h1>Страница не найдена</h1><Link to="/">В каталог</Link></section>} />
        </Routes>
      </main>
      
      <footer className="shell footer">Слот · учебный проект · онлайн-запись реализована, вроде 😂</footer>
    </>
  );
}