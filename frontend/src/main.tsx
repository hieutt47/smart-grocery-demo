import {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter, Link, Navigate, NavLink, Route, Routes, useLocation, useNavigate} from 'react-router-dom';
import {ChefHat, Heart, House, RotateCcw, Search, Sparkles, X} from 'lucide-react';
import {StoreProvider, useStore} from './context';
import {Brand, Empty, TasteOnboardingModal} from './components';
import {ScrollProgressBar} from './reveal';
import {Home} from './pages/Home';
import {Recipes} from './pages/Catalog';
import {Assistant} from './pages/Assistant';
import {Cook} from './pages/Cook';
import {SavedRecipes} from './pages/Saved';
import {About} from './pages/About';
import {Privacy} from './pages/Privacy';
import {setupNativeShell} from './native';
import '@fontsource/playfair-display/500.css';
import '@fontsource/playfair-display/600.css';
import '@fontsource/playfair-display/700.css';
import '@fontsource/playfair-display/400-italic.css';
import '@fontsource/playfair-display/600-italic.css';
import './styles/tokens.css';
import './styles/app.css';
import './styles/pages.css';

const NAVIGATION = [
  {to: '/', label: 'Trang chủ', icon: House},
  {to: '/assistant', label: 'Gợi ý món', icon: Sparkles},
  {to: '/recipes', label: 'Góc bếp', icon: ChefHat},
  {to: '/saved', label: 'Đã lưu', icon: Heart}
];

function RecipeSearch() {
  const location = useLocation();
  const navigate = useNavigate();
  const query = new URLSearchParams(location.search).get('q') || '';
  const [search, setSearch] = useState(query);
  const [prevQuery, setPrevQuery] = useState(query);

  if (query !== prevQuery && location.pathname === '/recipes') {
    setPrevQuery(query);
    setSearch(query);
  }

  return (
    <form
      className="commerce-search"
      role="search"
      onSubmit={event => {
        event.preventDefault();
        const trimmed = search.trim();
        navigate(trimmed ? `/recipes?q=${encodeURIComponent(trimmed)}` : '/recipes');
      }}
    >
      <input
        type="text"
        name="q"
        autoComplete="off"
        aria-label="Tìm món ăn hoặc công thức"
        placeholder="Tìm món, nguyên liệu…"
        value={search}
        onChange={event => setSearch(event.target.value)}
      />
      <button type="submit" aria-label="Tìm công thức">
        <Search size={17} aria-hidden="true" />
      </button>
    </form>
  );
}

function App() {
  const store = useStore();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    return setupNativeShell(() => {
      if (location.pathname !== '/') {
        navigate(-1);
        return true;
      }
      return false;
    });
  }, [location.pathname, navigate]);

  return (
    <>
      <a className="skip-link" href="#main">
        Chuyển đến nội dung chính
      </a>

      <header className="site-header commerce-header">
        <div className="commerce-masthead">
          <Brand />
          <nav className="commerce-links" aria-label="Điều hướng chính">
            <NavLink to="/" end>Trang chủ</NavLink>
            <NavLink to="/assistant"><Sparkles size={14} aria-hidden="true" /> Gợi ý món</NavLink>
            <NavLink to="/recipes">Góc bếp</NavLink>
            <NavLink to="/saved">Món đã lưu</NavLink>
            <NavLink to="/about">Về Bữa Nhà</NavLink>
          </nav>
          <div className="commerce-actions">
            <RecipeSearch />
            <Link className="header-cart commerce-cart" to="/saved" aria-label={`Đã lưu ${store.savedIds.length} món ăn`}>
              <Heart size={18} />
              <span>Đã lưu</span>
              <b>{store.savedIds.length}</b>
            </Link>
          </div>
        </div>
        <ScrollProgressBar />
      </header>

      {/* Global Error Notice */}
      {store.error && !store.expired && (
        <div className="global-error" role="alert">
          <span>{store.error}</span>
          {!store.ready && (
            <button type="button" onClick={() => void store.renew()} disabled={store.busy}>
              Thử kết nối lại
            </button>
          )}
          <button type="button" aria-label="Đóng thông báo" onClick={store.clearError}>
            <X size={17} />
          </button>
        </div>
      )}

      {/* Main Content Area */}
      <main id="main" className={location.pathname === '/' ? 'container container-home-bleed' : 'container'}>
        {store.expired ? (
          <div className="empty-state">
            <span className="empty-icon">
              <RotateCcw size={32} />
            </span>
            <h1>Phiên làm việc đã hết hạn</h1>
            <p className="muted">
              Dịch vụ vừa khởi động lại hoặc phiên duyệt web đã quá 24 giờ.
              <br />
              Bạn có thể bắt đầu phiên mới ngay để tiếp tục trò chuyện với trợ lý.
            </p>
            <button
              type="button"
              className="button primary"
              disabled={store.busy}
              onClick={() => void store.renew().then(() => { window.location.href = '/'; })}
            >
              Bắt đầu phiên mới
            </button>
          </div>
        ) : !store.ready ? (
          <div className="loading" role="status">
            <span className="spinner" />
            <span>Đang chuẩn bị không gian Bữa Nhà…</span>
          </div>
        ) : (
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="/cook" element={<Cook />} />
            <Route path="/assistant" element={<Assistant />} />
            <Route path="/saved" element={<SavedRecipes />} />
            <Route path="/about" element={<About />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/products/*" element={<Navigate to="/recipes" replace />} />
            <Route path="/cart" element={<Navigate to="/" replace />} />
            <Route path="/checkout" element={<Navigate to="/" replace />} />
            <Route path="/orders/*" element={<Navigate to="/" replace />} />
            <Route
              path="*"
              element={
                <Empty
                  title="Trang này không tồn tại"
                  text="Hãy quay lại trang chủ để khám phá gợi ý bữa ăn hôm nay nhé."
                  to="/"
                  label="Về trang chủ"
                />
              }
            />
          </Routes>
        )}
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div>
          <Brand />
          <p>Chọn điều giản dị. Chăm chút bữa nhà.</p>
        </div>
        <div>
          <span>Bữa Nhà — Trợ lý gợi ý ăn uống thông minh</span>
          <small className="muted">Phiên bản trải nghiệm dành cho dân văn phòng · Hoàn toàn miễn phí</small>
          <div className="footer-utility-links">
            <Link to="/about">Giới thiệu &amp; Quản lý phiên</Link>
            <Link to="/privacy">Chính sách bảo mật</Link>
          </div>
        </div>
      </footer>

      {/* Compact Mobile Utility Strip */}
      <div className="mobile-app-footnote">
        <Link to="/about">Về Bữa Nhà</Link>
        <span aria-hidden="true">·</span>
        <Link to="/privacy">Chính sách bảo mật</Link>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-nav" aria-label="Điều hướng điện thoại">
        {NAVIGATION.map(({to, label, icon: Icon}) => (
          <NavLink to={to} end={to === '/'} key={to}>
            <span>
              <Icon size={21} aria-hidden="true" />
              {to === '/saved' && store.savedIds.length > 0 && <b>{store.savedIds.length}</b>}
            </span>
            <small>{label}</small>
          </NavLink>
        ))}
      </nav>

      {store.ready && !store.expired && <TasteOnboardingModal />}

      {/* Toast Notification */}
      {store.toast && (
        <div className="toast" role="status">
          <Sparkles size={18} />
          <span>{store.toast}</span>
        </div>
      )}
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <StoreProvider>
      <App />
    </StoreProvider>
  </BrowserRouter>
);
