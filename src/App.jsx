import { useState, useEffect, useRef } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import QuickAccessGrid from './components/QuickAccessGrid.jsx';
import WelcomeCard from './components/WelcomeCard.jsx';
import NewsSection from './components/NewsSection.jsx';
import RightPanel from './components/RightPanel.jsx';
import SystemModals from './components/SystemModals.jsx';
import CredentialsVault from './components/CredentialsVault.jsx';
import { HelpCircle, ChevronLeft, ChevronRight } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('inicio');
  const [collapsedSidebar, setCollapsedSidebar] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSystemId, setActiveSystemId] = useState(null);

  // User details state
  const [userName, setUserName] = useState('Ana');
  const [userRole, setUserRole] = useState('Colaborador Noovi');

  // Horizontal scroll for categories filter
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const categoriesRef = useRef(null);

  const checkScroll = () => {
    if (categoriesRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = categoriesRef.current;
      setShowLeftArrow(scrollLeft > 5);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 5);
    }
  };

  useEffect(() => {
    const timer = setTimeout(checkScroll, 100);
    return () => clearTimeout(timer);
  }, [activeCategory]);

  useEffect(() => {
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const scrollCategories = (direction) => {
    if (categoriesRef.current) {
      const scrollAmount = 240;
      categoriesRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
      setTimeout(checkScroll, 300);
    }
  };

  const getFormattedDate = () => {
    const today = new Date();
    const formatter = new Intl.DateTimeFormat('pt-BR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    const formatted = formatter.format(today);
    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
  };

  const categories = [
    'Todos',
    'RH',
    'Treinamento',
    'Comunicação',
    'Financeiro',
    'TI',
    'Qualidade',
    'Facilities',
    'Comercial'
  ];

  // Auto-collapse sidebar based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setCollapsedSidebar(true);
      } else {
        setCollapsedSidebar(false);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleCardClick = (id) => {
    setActiveSystemId(id);
  };

  return (
    <div className="app-layout">
      
      {/* SIDEBAR ESQUERDA */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        collapsed={collapsedSidebar}
        setCollapsed={setCollapsedSidebar}
      />

      {/* CORE WRAPPER */}
      <div className="app-wrapper">
        
        {/* CABEÇALHO SUPERIOR */}
        <Header 
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenNotifications={() => alert('Abrindo painel de notificações')}
          collapsedSidebar={collapsedSidebar}
          setCollapsedSidebar={setCollapsedSidebar}
          userName={userName}
          setUserName={setUserName}
          userRole={userRole}
        />

        {/* CONTEÚDO PRINCIPAL */}
        <main className="main-viewport">
          <div className="view-container">
            {activeTab === 'inicio' ? (
              <div className="home-layout">
                {/* Left/Center Column */}
                <div className="home-main-col">
                  
                  {/* SAUDAÇÃO E DATA ATUAL */}
                  <div className="greeting-panel">
                    <h1 className="greeting-title">
                      Olá, {userName}
                    </h1>
                    <p className="greeting-date">
                      {getFormattedDate()}
                    </p>
                  </div>

                  {/* FILTROS HORIZONTAIS COM SETAS */}
                  <div className="category-filter-bar">
                    {showLeftArrow && (
                      <button
                        onClick={() => scrollCategories('left')}
                        className="scroll-arrow-btn left"
                        title="Ver categorias anteriores"
                      >
                        <ChevronLeft style={{ width: '14px', height: '14px' }} />
                      </button>
                    )}

                    <div 
                      ref={categoriesRef}
                      onScroll={checkScroll}
                      className="category-scroll-container scrollbar-none"
                    >
                      {categories.map((cat) => {
                        const isActive = activeCategory.toLowerCase() === cat.toLowerCase();
                        return (
                          <button
                            key={cat}
                            id={`filter-pill-${cat.toLowerCase()}`}
                            onClick={() => setActiveCategory(cat)}
                            className={`category-pill ${isActive ? 'active' : ''}`}
                          >
                            {cat}
                          </button>
                        );
                      })}
                    </div>

                    {showRightArrow && (
                      <button
                        onClick={() => scrollCategories('right')}
                        className="scroll-arrow-btn right"
                        title="Ver mais categorias"
                      >
                        <ChevronRight style={{ width: '14px', height: '14px' }} />
                      </button>
                    )}
                  </div>

                  {/* SEÇÃO PRINCIPAL (Grid Acessos Rápidos) */}
                  <QuickAccessGrid 
                    activeCategory={activeCategory}
                    searchQuery={searchQuery}
                    onCardClick={handleCardClick}
                  />

                  {/* CARD DE BOAS-VINDAS */}
                  <WelcomeCard />

                  {/* SEÇÃO DE NOTÍCIAS */}
                  <NewsSection />

                </div>

                {/* Painel Direito */}
                <div className="home-right-col">
                  <RightPanel />
                </div>
              </div>
            ) : activeTab === 'faq' ? (
              <CredentialsVault />
            ) : (
              // Tela de backup para outras abas
              <div className="backup-view">
                <div className="backup-icon-wrapper">
                  <HelpCircle style={{ width: '32px', height: '32px' }} />
                </div>
                <h2 className="backup-title">
                  Seção em integração
                </h2>
                <p className="backup-text">
                  Esta aba ({activeTab.toUpperCase()}) está sendo integrada com os repositórios corporativos locais, sistemas do SharePoint e canais de comunicação interna.
                </p>
                <button
                  onClick={() => setActiveTab('inicio')}
                  className="btn-primary"
                >
                  Voltar para o Início
                </button>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* OVERLAY DE MODAIS DO SISTEMA */}
      <SystemModals 
        activeSystemId={activeSystemId}
        onClose={() => setActiveSystemId(null)}
        userName={userName}
      />

    </div>
  );
}
