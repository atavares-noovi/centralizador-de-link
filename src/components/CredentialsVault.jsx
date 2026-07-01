import { useState, useEffect } from 'react';
import { 
  KeyRound, 
  Eye, 
  EyeOff, 
  Copy, 
  Plus, 
  Search, 
  Trash2, 
  Edit2, 
  ExternalLink, 
  Check, 
  Lock, 
  Mail, 
  X,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

const API_URL = 'http://localhost:8080/api/credentials';

const defaultCredentials = [
  {
    id: 1,
    siteName: 'Portal Noovi Cloud',
    email: 'colaborador@noovi.com.br',
    password: 'Noovi@Experience2026',
    notes: 'Acesso principal à intranet corporativa e folha de ponto',
    category: 'Sistemas',
    url: 'https://ais-pre-miyxbo35muq7b7cvlozjgi-826174505565.us-east1.run.app'
  },
  {
    id: 2,
    siteName: 'E-mail Outlook Corporativo',
    email: 'colaborador.suporte@noovi.com.br',
    password: 'SecureP@ssw0rd!Noovi',
    notes: 'E-mail oficial Outlook Exchange Noovi Cloud',
    category: 'E-mail',
    url: 'https://outlook.office.com'
  },
  {
    id: 3,
    siteName: 'Ferramenta Slack Noovi',
    email: 'colaborador@noovi.com.br',
    password: 'slack#noovi#992',
    notes: 'Canal de comunicação instantânea oficial',
    category: 'Comunicação',
    url: 'https://slack.com'
  }
];

export default function CredentialsVault() {
  const [credentials, setCredentials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);

  const loadCredentials = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('Erro na resposta do backend');
      const data = await res.json();
      setCredentials(data);
      setUsingFallback(false);
    } catch (err) {
      console.warn('Backend Java de credenciais indisponível, usando localStorage como fallback:', err);
      setUsingFallback(true);
      const saved = localStorage.getItem('noovi_saved_credentials');
      if (saved) {
        try {
          setCredentials(JSON.parse(saved));
        } catch (e) {
          setCredentials(defaultCredentials);
        }
      } else {
        setCredentials(defaultCredentials);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCredentials();
  }, []);

  useEffect(() => {
    if (usingFallback && credentials.length > 0) {
      localStorage.setItem('noovi_saved_credentials', JSON.stringify(credentials));
    }
  }, [credentials, usingFallback]);

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [visiblePasswords, setVisiblePasswords] = useState({});
  const [copiedId, setCopiedId] = useState(null);
  const [copiedType, setCopiedType] = useState(null);

  // Modal states
  const [editingCred, setEditingCred] = useState(null);
  const [isNew, setIsNew] = useState(false);
  
  // Form fields
  const [siteName, setSiteName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notes, setNotes] = useState('');
  const [category, setCategory] = useState('Sistemas');
  const [url, setUrl] = useState('');

  const categories = ['Todos', 'Sistemas', 'E-mail', 'Comunicação', 'Outros'];

  // Copy helper
  const handleCopy = (text, id, type) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setCopiedType(type);
    setTimeout(() => {
      setCopiedId(null);
      setCopiedType(null);
    }, 2000);
  };

  const handleTogglePassword = (id) => {
    setVisiblePasswords(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleAddNew = () => {
    setIsNew(true);
    setSiteName('');
    setEmail('');
    setPassword('');
    setNotes('');
    setCategory('Sistemas');
    setUrl('');
    setEditingCred({
      siteName: '',
      email: '',
      password: '',
      notes: '',
      category: 'Sistemas',
      url: ''
    });
  };

  const handleEdit = (cred) => {
    setIsNew(false);
    setEditingCred(cred);
    setSiteName(cred.siteName);
    setEmail(cred.email);
    setPassword(cred.password || '');
    setNotes(cred.notes || '');
    setCategory(cred.category || 'Sistemas');
    setUrl(cred.url || '');
  };

  const handleDelete = async (id) => {
    if (!confirm('Deseja excluir esta credencial permanentemente?')) return;

    if (usingFallback) {
      setCredentials(prev => prev.filter(c => c.id !== id));
      setEditingCred(null);
    } else {
      try {
        const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Falha ao deletar do servidor');
        loadCredentials();
        setEditingCred(null);
      } catch (err) {
        alert('Erro ao excluir no servidor. Excluindo localmente...');
        setUsingFallback(true);
        setCredentials(prev => prev.filter(c => c.id !== id));
        setEditingCred(null);
      }
    }
  };

  const handleSave = async () => {
    if (!siteName.trim() || !email.trim() || !editingCred) return;

    const payload = {
      ...editingCred,
      siteName: siteName.trim(),
      email: email.trim(),
      password: password.trim() || undefined,
      notes: notes.trim() || undefined,
      category,
      url: url.trim() || undefined
    };

    if (usingFallback) {
      if (isNew) {
        payload.id = `cred-${Date.now()}`;
        setCredentials(prev => [...prev, payload]);
      } else {
        setCredentials(prev => prev.map(c => c.id === editingCred.id ? payload : c));
      }
    } else {
      try {
        let res;
        if (isNew) {
          res = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
        } else {
          res = await fetch(`${API_URL}/${editingCred.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
        }
        if (!res.ok) throw new Error('Erro ao salvar no backend');
        loadCredentials();
      } catch (err) {
        alert('Erro ao salvar no servidor. Salvando localmente...');
        setUsingFallback(true);
        if (isNew) {
          payload.id = `cred-${Date.now()}`;
          setCredentials(prev => [...prev, payload]);
        } else {
          setCredentials(prev => prev.map(c => c.id === editingCred.id ? payload : c));
        }
      }
    }

    setEditingCred(null);
  };

  const handleResetDefaults = async () => {
    if (!confirm('Deseja restaurar as credenciais padrão de demonstração?')) return;

    if (usingFallback) {
      setCredentials(defaultCredentials);
      localStorage.setItem('noovi_saved_credentials', JSON.stringify(defaultCredentials));
    } else {
      try {
        const res = await fetch(`${API_URL}/reset`, { method: 'POST' });
        if (!res.ok) throw new Error('Erro ao resetar no servidor');
        loadCredentials();
      } catch (err) {
        alert('Erro ao resetar no servidor. Resetando localmente...');
        setUsingFallback(true);
        setCredentials(defaultCredentials);
        localStorage.setItem('noovi_saved_credentials', JSON.stringify(defaultCredentials));
      }
    }
  };

  const filtered = credentials.filter(cred => {
    const matchesSearch = 
      cred.siteName.toLowerCase().includes(search.toLowerCase()) ||
      cred.email.toLowerCase().includes(search.toLowerCase()) ||
      (cred.notes && cred.notes.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory = 
      selectedCategory === 'Todos' || 
      cred.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* HEADER DO COFRE */}
      <div className="vault-header-card">
        <div className="vault-header-content">
          <div className="vault-info-group">
            <div className="vault-icon-box">
              <KeyRound style={{ width: '28px', height: '28px' }} />
            </div>
            <div>
              <h2 className="vault-title">
                Cofre de Contas e Senhas
                {usingFallback && <span style={{ fontSize: '12px', color: 'var(--text-light)', fontWeight: 'normal', marginLeft: '8px' }}>(Offline)</span>}
              </h2>
              <p className="vault-subtitle">
                Guarde, organize e acesse com facilidade as suas contas, e-mails e senhas de forma segura.
              </p>
            </div>
          </div>
          <div className="vault-actions">
            <button
              onClick={handleResetDefaults}
              className="btn-secondary"
            >
              Restaurar Padrão
            </button>
            <button
              onClick={handleAddNew}
              className="btn-primary"
            >
              <Plus className="w-4 h-4" />
              Nova Conta
            </button>
          </div>
        </div>
      </div>

      {/* FILTROS E PESQUISA */}
      <div className="vault-filters-bar">
        <div className="vault-search-box">
          <Search className="header-search-icon" style={{ width: '16px', height: '16px' }} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Pesquisar site, e-mail, notas..."
            className="vault-search-input"
          />
        </div>

        <div style={{ display: 'flex', gap: '6px', overflowX: 'auto' }}>
          {categories.map(cat => {
            const isSel = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`category-pill ${isSel ? 'active' : ''}`}
                style={{ padding: '6px 14px', fontSize: '12px' }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* LISTAGEM DE CREDENCIAIS */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-light)', fontSize: '13px' }}>
          Carregando credenciais...
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ backgroundColor: 'white', border: '1px solid var(--border-color)', borderRadius: '24px', padding: '48px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--primary-light)', color: 'var(--primary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Lock className="w-6 h-6" />
          </div>
          <h3 style={{ fontSize: '15px', color: 'var(--text-main)', margin: 0, fontWeight: '700' }}>Nenhuma credencial encontrada</h3>
          <p style={{ fontSize: '12px', color: 'var(--text-sub)', margin: 0, maxWidth: '320px', lineHeight: 1.5 }}>
            Nenhuma conta ou senha cadastrada corresponde aos filtros. Clique em "Nova Conta" para cadastrar.
          </p>
        </div>
      ) : (
        <div className="vault-grid">
          {filtered.map(cred => {
            const isVisible = !!visiblePasswords[cred.id];
            return (
              <div
                key={cred.id}
                className="credential-card"
              >
                <div className="credential-card-header">
                  <div>
                    <span className="credential-badge">
                      {cred.category || 'Geral'}
                    </span>
                    <h3 className="credential-card-title" style={{ margin: '4px 0 0 0', fontWeight: '800' }}>
                      {cred.siteName}
                    </h3>
                  </div>
                  
                  <div className="credential-card-actions">
                    <button
                      onClick={() => handleEdit(cred)}
                      className="credential-action-btn"
                      title="Editar credencial"
                    >
                      <Edit2 style={{ width: '14px', height: '14px' }} />
                    </button>
                    <button
                      onClick={() => handleDelete(cred.id)}
                      className="credential-action-btn delete"
                      title="Excluir credencial"
                    >
                      <Trash2 style={{ width: '14px', height: '14px' }} />
                    </button>
                  </div>
                </div>

                {/* Email */}
                <div className="credential-field">
                  <div className="credential-field-label">
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Mail className="w-3.5 h-3.5" /> E-mail / Usuário</span>
                    <button
                      onClick={() => handleCopy(cred.email, cred.id, 'email')}
                      className="btn-copy-field"
                    >
                      {copiedId === cred.id && copiedType === 'email' ? (
                        <>
                          <Check className="w-3 h-3" /> Copiado!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" /> Copiar
                        </>
                      )}
                    </button>
                  </div>
                  <div className="credential-field-value-box">
                    {cred.email}
                  </div>
                </div>

                {/* Password */}
                {cred.password && (
                  <div className="credential-field">
                    <div className="credential-field-label">
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Lock className="w-3.5 h-3.5" /> Senha</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <button
                          onClick={() => handleTogglePassword(cred.id)}
                          style={{ background: 'none', border: 'none', color: 'var(--text-light)', cursor: 'pointer' }}
                          title={isVisible ? "Ocultar senha" : "Ver senha"}
                        >
                          {isVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                        <button
                          onClick={() => handleCopy(cred.password, cred.id, 'pass')}
                          className="btn-copy-field"
                        >
                          {copiedId === cred.id && copiedType === 'pass' ? (
                            <>
                              <Check className="w-3 h-3" /> Copiado!
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" /> Copiar
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                    <div className="credential-field-value-box password">
                      {isVisible ? cred.password : '••••••••••••••••'}
                    </div>
                  </div>
                )}

                {/* Notes & URL */}
                {(cred.notes || cred.url) && (
                  <div className="credential-notes" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {cred.notes && (
                      <span style={{ display: 'block' }}>"{cred.notes}"</span>
                    )}
                    {cred.url && (
                      <a
                        href={cred.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="credential-link"
                      >
                        Ir para o site <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* MODAL ADICIONAR / EDITAR */}
      {editingCred && (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-header">
              <h3 className="modal-title">
                <ShieldCheck className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                {isNew ? 'Cadastrar Nova Credencial' : 'Editar Credencial'}
              </h3>
              <button
                onClick={() => setEditingCred(null)}
                className="modal-close-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Nome do Site ou Sistema *</label>
                <input
                  type="text"
                  value={siteName}
                  onChange={(e) => setSiteName(e.target.value)}
                  className="form-input"
                  placeholder="Ex: Noovi Cloud Admin"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">E-mail / Usuário / Login *</label>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                  placeholder="Ex: admin@noovi.com"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Senha</label>
                <input
                  type="text"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input"
                  placeholder="Ex: SenhaForte123!"
                />
              </div>

              <div className="form-row-2col">
                <div className="form-group">
                  <label className="form-label">Categoria</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="form-select"
                  >
                    <option value="Sistemas">Sistemas</option>
                    <option value="E-mail">E-mail</option>
                    <option value="Comunicação">Comunicação</option>
                    <option value="Outros">Outros</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">URL (Opcional)</label>
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="form-input"
                    placeholder="Ex: https://..."
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Notas / Observações</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  className="form-textarea"
                  placeholder="Instruções extras..."
                />
              </div>
            </div>

            <div className="modal-footer" style={{ borderTop: 'none', paddingTop: 0 }}>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', width: '100%' }}>
                <button
                  type="button"
                  onClick={() => setEditingCred(null)}
                  className="btn-secondary"
                  style={{ padding: '8px 14px', fontSize: '12px' }}
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={!siteName.trim() || !email.trim()}
                  className="btn-primary"
                  style={{ padding: '8px 16px', fontSize: '12px' }}
                >
                  Salvar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DICA DE SEGURANÇA */}
      <div className="security-tip-card">
        <AlertCircle className="security-tip-icon" style={{ width: '20px', height: '20px' }} />
        <div className="security-tip-content">
          <h4 className="security-tip-title">Dica de Segurança</h4>
          <p className="security-tip-desc">
            Todas as senhas e e-mails permanecem estritamente no seu próprio navegador e no seu banco de dados Java seguro. Nunca compartilhe suas credenciais pessoais com terceiros.
          </p>
        </div>
      </div>
    </div>
  );
}
