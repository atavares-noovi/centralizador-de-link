import { useState } from 'react';
import { 
  Home, 
  Folder, 
  LayoutGrid, 
  MessageSquare, 
  Star, 
  Heart, 
  Newspaper, 
  Link as LinkIcon, 
  KeyRound, 
  Settings, 
  Menu
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, collapsed, setCollapsed }) {
  const menuItems = [
    { id: 'inicio', label: 'Início', icon: Home },
    { id: 'documentos', label: 'Documentos', icon: Folder },
    { id: 'servicos', label: 'Serviços', icon: LayoutGrid },
    { id: 'comunicacoes', label: 'Comunicações', icon: MessageSquare },
    { id: 'atalhos', label: 'Atalhos', icon: Star },
    { id: 'favoritos', label: 'Meus Favoritos', icon: Heart },
    { id: 'noticias', label: 'Notícias', icon: Newspaper },
    { id: 'links', label: 'Links Úteis', icon: LinkIcon },
    { id: 'faq', label: 'Cofre de Contas', icon: KeyRound },
    { id: 'configuracoes', label: 'Configurações', icon: Settings },
  ];

  return (
    <aside id="portal-sidebar" className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div>
        {/* Top Header Logo */}
        <div className="sidebar-header">
          {collapsed ? (
            <button
              id="toggle-sidebar-header-collapsed"
              onClick={() => setCollapsed(false)}
              className="sidebar-collapse-btn"
              title="Expandir menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          ) : (
            <>
              <div className="sidebar-logo">
                <div className="sidebar-logo-img">N</div>
                <div className="sidebar-logo-text-wrapper" style={{ display: 'flex', flexDirection: 'column' }}>
                  <span className="sidebar-logo-text" style={{ color: 'var(--primary-color)' }}>
                    noovi
                  </span>
                  <span style={{ fontSize: '7px', letterSpacing: '0.2em', color: 'var(--text-sub)', fontWeight: '500', textTransform: 'uppercase', marginTop: '1px' }}>
                    CLOUD EXPERIENCE
                  </span>
                </div>
              </div>

              <button
                id="toggle-sidebar-header-expanded"
                onClick={() => setCollapsed(true)}
                className="sidebar-collapse-btn"
                title="Recolher menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Menu Items */}
        <nav className="sidebar-menu">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`sidebar-item-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`sidebar-item-btn ${isActive ? 'active' : ''}`}
                style={{ position: 'relative' }}
              >
                <IconComponent className="sidebar-item-icon" style={{ width: '20px', height: '20px', flexShrink: 0 }} />
                
                {!collapsed && (
                  <span className="sidebar-item-text">
                    {item.label}
                  </span>
                )}

                {/* Tooltip no modo colapsado */}
                {collapsed && (
                  <div className="sidebar-tooltip" style={{
                    position: 'absolute',
                    left: '64px',
                    backgroundColor: '#222222',
                    color: 'white',
                    fontSize: '11px',
                    padding: '6px 10px',
                    borderRadius: '6px',
                    opacity: 0,
                    pointerEvents: 'none',
                    transition: 'opacity 0.2s',
                    whiteSpace: 'nowrap',
                    zIndex: 99
                  }}>
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
