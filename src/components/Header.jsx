import { useState } from 'react';
import { Bell, Search, ChevronDown, User, Settings, LogOut } from 'lucide-react';

export default function Header({
  onSearchChange,
  searchQuery,
  onOpenNotifications,
  collapsedSidebar,
  setCollapsedSidebar,
  userName,
  setUserName,
  userRole
}) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifBadgeCount, setNotifBadgeCount] = useState(3);
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(userName);
  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState(false);

  const getInitials = (name) => {
    if (!name || !name.trim()) return 'UN';
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return parts[0].substring(0, 2).toUpperCase();
  };

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Novo Comunicado', text: 'Novo canal de atendimento ativo.', time: 'há 5 min' },
    { id: 2, title: 'Inscrição em Curso', text: 'Treinamento de IA disponível na Universidade Noovi.', time: 'há 1h' },
    { id: 3, title: 'Inglês Edu', text: 'Sua aula de conversação começa em 30 minutos.', time: 'há 2h' },
  ]);

  const handleClearNotifications = () => {
    setNotifBadgeCount(0);
    setNotifications([]);
  };

  return (
    <header className="header">
      {/* Botão de Toggle Sidebar para Mobile */}
      <button
        className="header-toggle-sidebar"
        onClick={() => {
          const sidebar = document.getElementById('portal-sidebar');
          if (sidebar) sidebar.classList.toggle('mobile-open');
        }}
      >
        <ChevronDown style={{ transform: 'rotate(-90deg)' }} />
      </button>

      {/* Busca Global */}
      <div className="header-left">
        <div className="header-search">
          <Search className="header-search-icon" style={{ width: '18px', height: '18px' }} />
          <input
            id="global-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar por conteúdos, pessoas ou serviços..."
            className="header-search-input"
          />
        </div>
      </div>

      {/* Perfil & Notificações */}
      <div className="header-right">
        {/* Notificações */}
        <div style={{ position: 'relative' }}>
          <button
            id="notifications-bell-btn"
            onClick={() => setShowNotificationsDropdown(!showNotificationsDropdown)}
            className="header-action-btn"
            style={{ position: 'relative' }}
          >
            <Bell style={{ width: '18px', height: '18px' }} />
            {notifBadgeCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '6px',
                right: '6px',
                backgroundColor: 'var(--primary-color)',
                color: 'white',
                fontSize: '9px',
                fontWeight: '700',
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1.5px solid white'
              }}>
                {notifBadgeCount}
              </span>
            )}
          </button>

          {showNotificationsDropdown && (
            <div style={{
              position: 'absolute',
              right: 0,
              marginTop: '10px',
              width: '320px',
              backgroundColor: 'white',
              border: '1px solid var(--border-color)',
              borderRadius: '16px',
              padding: '16px',
              boxShadow: 'var(--shadow-lg)',
              zIndex: 99
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', paddingBottom: '8px', borderBottom: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)' }}>Notificações</span>
                {notifBadgeCount > 0 && (
                  <button
                    onClick={handleClearNotifications}
                    style={{ background: 'none', border: 'none', fontSize: '11px', color: 'var(--primary-color)', cursor: 'pointer', fontWeight: '600' }}
                  >
                    Limpar tudo
                  </button>
                )}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '240px', overflowY: 'auto' }}>
                {notifications.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '16px 0', color: 'var(--text-light)', fontSize: '12px' }}>
                    Nenhuma nova notificação
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div key={notif.id} style={{ padding: '8px', borderBottom: '1px solid var(--bg-color)', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)' }}>{notif.title}</span>
                        <span style={{ fontSize: '10px', color: 'var(--text-light)' }}>{notif.time}</span>
                      </div>
                      <p style={{ fontSize: '11px', color: 'var(--text-sub)' }}>{notif.text}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Bloco do Perfil do Usuário */}
        <div className="header-profile-dropdown">
          <button
            id="profile-dropdown-btn"
            onClick={() => {
              setProfileOpen(!profileOpen);
              setIsEditingName(false);
              setTempName(userName);
            }}
            className="header-profile-trigger"
          >
            <div className="header-profile-avatar">
              {getInitials(userName)}
            </div>
            <div className="header-profile-info">
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span className="header-profile-name">Olá, {userName}</span>
                <ChevronDown style={{ width: '12px', height: '12px', color: 'var(--text-light)' }} />
              </div>
              <span className="header-profile-role">{userRole}</span>
            </div>
          </button>

          {profileOpen && (
            <div style={{
              position: 'absolute',
              right: 0,
              marginTop: '10px',
              width: '240px',
              backgroundColor: 'white',
              border: '1px solid var(--border-color)',
              borderRadius: '16px',
              padding: '12px',
              boxShadow: 'var(--shadow-lg)',
              zIndex: 99
            }}>
              <div style={{ padding: '8px', borderBottom: '1px solid var(--border-color)', marginBottom: '8px' }}>
                {isEditingName ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (tempName.trim()) {
                        setUserName(tempName.trim());
                        setIsEditingName(false);
                      }
                    }}
                    style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
                  >
                    <label style={{ fontSize: '9px', fontWeight: '700', textTransform: 'uppercase', color: 'var(--primary-color)' }}>
                      Nome do Colaborador
                    </label>
                    <input
                      type="text"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      autoFocus
                      className="form-input"
                      style={{ padding: '6px 10px', fontSize: '12px' }}
                    />
                    <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                      <button
                        type="button"
                        onClick={() => {
                          setIsEditingName(false);
                          setTempName(userName);
                        }}
                        className="btn-secondary"
                        style={{ padding: '4px 8px', fontSize: '10px' }}
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        disabled={!tempName.trim()}
                        className="btn-primary"
                        style={{ padding: '4px 8px', fontSize: '10px' }}
                      >
                        Salvar
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <p style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)' }}>{userName}</p>
                    <p style={{ fontSize: '11px', color: 'var(--text-sub)', marginTop: '2px' }}>colaborador@noovi.com.br</p>
                  </>
                )}
              </div>

              {!isEditingName && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <button
                    onClick={() => {
                      setIsEditingName(true);
                      setTempName(userName);
                    }}
                    className="sidebar-item-btn"
                    style={{ padding: '8px 12px', fontSize: '12px' }}
                  >
                    <User style={{ width: '14px', height: '14px' }} />
                    Editar Nome
                  </button>
                  <button
                    onClick={() => setProfileOpen(false)}
                    className="sidebar-item-btn"
                    style={{ padding: '8px 12px', fontSize: '12px' }}
                  >
                    <Settings style={{ width: '14px', height: '14px' }} />
                    Configurações
                  </button>
                  <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '4px 0' }} />
                  <button
                    onClick={() => {
                      setUserName("Ana Maria");
                      setProfileOpen(false);
                    }}
                    className="sidebar-item-btn"
                    style={{ padding: '8px 12px', fontSize: '12px', color: '#DC2626' }}
                  >
                    <LogOut style={{ width: '14px', height: '14px' }} />
                    Resetar Nome
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
