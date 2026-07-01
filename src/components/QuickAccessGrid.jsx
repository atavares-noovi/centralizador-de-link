import { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  FileText, 
  Clock, 
  Users, 
  Megaphone, 
  Award, 
  BookOpen,
  Sparkles,
  Languages,
  MoreVertical,
  X,
  Plus,
  Trash2,
  Edit2
} from 'lucide-react';

const API_URL = 'http://localhost:8080/api/links';

const defaultCards = [
  {
    id: 1,
    title: 'ABT Cervello',
    description: 'Chamados e suporte',
    iconType: 'betta',
    category: 'TI',
    link: 'https://www.cervelloesm.com.br/ABT/?page=aHR0cHM6Ly93d3cuY2VydmVsbG9lc20uY29tLmJyL0FCVC9Qb3J0YWwvSG9tZQ%3D%3D',
  },
  {
    id: 2,
    title: 'Universidade Noovi',
    description: 'Ensino e cursos',
    iconType: 'universidade',
    category: 'Treinamento',
    link: 'https://universidade.abtatividades.com.br/login/index.php',
  },
  {
    id: 3,
    title: 'Inglês Edu',
    description: 'Aulas de inglês',
    iconType: 'ingles',
    category: 'Treinamento',
    link: 'https://inglesedu.thinkific.com/collections',
  },
  {
    id: 4,
    title: 'Holerite',
    description: 'Consulta',
    iconType: 'holerite',
    category: 'Financeiro',
    link: 'http://erp.bettaglobal.com.br:8180/mgepes/html5/PortalRH/Login.html',
  },
  {
    id: 5,
    title: 'Bate Ponto',
    description: 'Registrar ponto',
    iconType: 'ponto',
    category: 'RH',
    link: 'https://hora-certa.bettaglobal.com.br/time-clock',
  }
];

export default function QuickAccessGrid({ activeCategory, searchQuery, onCardClick }) {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);

  // Load cards from API with localStorage fallback
  const loadCards = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('Erro na resposta do backend');
      const data = await res.json();
      setCards(data);
      setUsingFallback(false);
    } catch (err) {
      console.warn('Backend Java indisponível, usando localStorage como fallback:', err);
      setUsingFallback(true);
      const saved = localStorage.getItem('noovi_quick_access_cards');
      if (saved) {
        try {
          setCards(JSON.parse(saved));
        } catch (e) {
          setCards(defaultCards);
        }
      } else {
        setCards(defaultCards);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCards();
  }, []);

  // Save to localStorage when fallback is active
  useEffect(() => {
    if (usingFallback && cards.length > 0) {
      localStorage.setItem('noovi_quick_access_cards', JSON.stringify(cards));
    }
  }, [cards, usingFallback]);

  // Modal states
  const [editingCard, setEditingCard] = useState(null);
  const [isNew, setIsNew] = useState(false);
  
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editLink, setEditLink] = useState('');
  const [editIcon, setEditIcon] = useState('comunicado');
  const [editCategory, setEditCategory] = useState('TI');

  // Filters
  let filtered = cards;
  if (activeCategory !== 'Todos') {
    filtered = cards.filter(card => card.category?.toLowerCase() === activeCategory.toLowerCase());
  }

  if (searchQuery.trim() !== '') {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter(card => 
      card.title.toLowerCase().includes(query) || 
      card.description.toLowerCase().includes(query) ||
      (card.category && card.category.toLowerCase().includes(query))
    );
  }

  const handleAddNew = () => {
    setIsNew(true);
    setEditTitle('');
    setEditDescription('');
    setEditLink('');
    setEditIcon('comunicado');
    const defaultCat = activeCategory !== 'Todos' ? activeCategory : 'TI';
    setEditCategory(defaultCat);
    setEditingCard({
      title: '',
      description: '',
      iconType: 'comunicado',
      category: defaultCat,
      link: ''
    });
  };

  const handleEditClick = (card) => {
    setIsNew(false);
    setEditingCard(card);
    setEditTitle(card.title);
    setEditDescription(card.description);
    setEditLink(card.link || '');
    setEditIcon(card.iconType);
    setEditCategory(card.category);
  };

  const handleSave = async () => {
    if (!editTitle.trim() || !editingCard) return;

    const cardPayload = {
      ...editingCard,
      title: editTitle.trim(),
      description: editDescription.trim(),
      link: editLink.trim() || undefined,
      iconType: editIcon,
      category: editCategory,
    };

    if (usingFallback) {
      // Fallback local
      if (isNew) {
        cardPayload.id = `custom-${Date.now()}`;
        setCards(prev => [...prev, cardPayload]);
      } else {
        setCards(prev => prev.map(c => c.id === editingCard.id ? cardPayload : c));
      }
    } else {
      // Backend Java
      try {
        let res;
        if (isNew) {
          res = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(cardPayload)
          });
        } else {
          res = await fetch(`${API_URL}/${editingCard.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(cardPayload)
          });
        }
        if (!res.ok) throw new Error('Falha ao salvar no backend');
        loadCards();
      } catch (err) {
        alert('Erro ao salvar no servidor. Salvando localmente...');
        setUsingFallback(true);
        if (isNew) {
          cardPayload.id = `custom-${Date.now()}`;
          setCards(prev => [...prev, cardPayload]);
        } else {
          setCards(prev => prev.map(c => c.id === editingCard.id ? cardPayload : c));
        }
      }
    }
    setEditingCard(null);
  };

  const handleDelete = async (id) => {
    if (!confirm('Tem certeza de que deseja excluir este acesso rápido?')) return;

    if (usingFallback) {
      setCards(prev => prev.filter(c => c.id !== id));
      setEditingCard(null);
    } else {
      try {
        const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Falha ao deletar do servidor');
        loadCards();
        setEditingCard(null);
      } catch (err) {
        alert('Erro ao excluir no servidor. Excluindo localmente...');
        setUsingFallback(true);
        setCards(prev => prev.filter(c => c.id !== id));
        setEditingCard(null);
      }
    }
  };

  const handleResetDefaults = async () => {
    if (!confirm('Deseja restaurar os acessos rápidos originais?')) return;

    if (usingFallback) {
      setCards(defaultCards);
      localStorage.setItem('noovi_quick_access_cards', JSON.stringify(defaultCards));
    } else {
      try {
        const res = await fetch(`${API_URL}/reset`, { method: 'POST' });
        if (!res.ok) throw new Error('Falha ao resetar no servidor');
        loadCards();
      } catch (err) {
        alert('Erro ao resetar no servidor. Resetando localmente...');
        setUsingFallback(true);
        setCards(defaultCards);
        localStorage.setItem('noovi_quick_access_cards', JSON.stringify(defaultCards));
      }
    }
  };

  const renderCardIcon = (type) => {
    switch (type) {
      case 'betta':
        return <Sparkles className="quick-access-icon" />;
      case 'universidade':
        return <GraduationCap className="quick-access-icon" />;
      case 'ingles':
        return <Languages className="quick-access-icon" />;
      case 'holerite':
        return <FileText className="quick-access-icon" />;
      case 'ponto':
        return <Clock className="quick-access-icon" />;
      case 'rh':
        return <Users className="quick-access-icon" />;
      case 'treinamento':
        return <Award className="quick-access-icon" />;
      case 'comunicado':
        return <Megaphone className="quick-access-icon" />;
      default:
        return <BookOpen className="quick-access-icon" />;
    }
  };

  return (
    <div className="quick-access-section">
      <div className="section-title-bar">
        <h2 className="section-title">
          Acessos rápidos 
          {usingFallback && <span style={{ fontSize: '11px', color: 'var(--text-light)', fontWeight: 'normal', marginLeft: '8px' }}>(Offline Local)</span>}
        </h2>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-light)', fontSize: '13px' }}>
          Carregando acessos rápidos...
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ backgroundColor: 'white', borderRadius: '24px', border: '1px solid var(--border-color)', padding: '48px', textAlign: 'center', color: 'var(--text-sub)', fontSize: '13px' }}>
          Nenhum sistema encontrado com os filtros selecionados.
        </div>
      ) : (
        <div className="quick-access-grid">
          {filtered.map((card) => (
            <div
              key={card.id}
              id={`quick-access-card-${card.id}`}
              onClick={() => {
                if (card.link) {
                  window.open(card.link, '_blank');
                } else {
                  onCardClick(card.id);
                }
              }}
              className="quick-access-card"
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleEditClick(card);
                }}
                className="quick-access-card-options-btn"
                title="Editar acesso"
              >
                <MoreVertical className="w-3.5 h-3.5" />
              </button>

              <div className="quick-access-icon-wrapper">
                {renderCardIcon(card.iconType)}
              </div>

              <h3 className="quick-access-card-title">
                {card.title}
              </h3>
              <p className="quick-access-card-desc">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Acoes de rodapé */}
      <div className="quick-access-actions-bar">
        <button
          onClick={handleResetDefaults}
          className="btn-secondary"
          title="Restaurar originais"
        >
          Restaurar Padrão
        </button>
        <button
          onClick={handleAddNew}
          className="btn-primary-outline"
        >
          <Plus className="w-3.5 h-3.5" />
          Adicionar Acesso
        </button>
      </div>

      {/* Modal Add/Edit */}
      {editingCard && (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-header">
              <h3 className="modal-title">
                {isNew ? 'Adicionar Acesso Rápido' : 'Editar Acesso Rápido'}
              </h3>
              <button
                onClick={() => setEditingCard(null)}
                className="modal-close-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Título</label>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="form-input"
                  placeholder="Ex: Minha Intranet"
                  autoFocus
                />
              </div>

              <div className="form-group">
                <label className="form-label">Descrição</label>
                <input
                  type="text"
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="form-input"
                  placeholder="Ex: Consulta rápida de links"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Link (URL)</label>
                <input
                  type="text"
                  value={editLink}
                  onChange={(e) => setEditLink(e.target.value)}
                  className="form-input"
                  placeholder="Ex: https://google.com"
                />
              </div>

              <div className="form-row-2col">
                <div className="form-group">
                  <label className="form-label">Categoria</label>
                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value)}
                    className="form-select"
                  >
                    <option value="RH">RH</option>
                    <option value="Treinamento">Treinamento</option>
                    <option value="Comunicação">Comunicação</option>
                    <option value="Financeiro">Financeiro</option>
                    <option value="TI">TI</option>
                    <option value="Qualidade">Qualidade</option>
                    <option value="Facilities">Facilities</option>
                    <option value="Comercial">Comercial</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Ícone</label>
                  <select
                    value={editIcon}
                    onChange={(e) => setEditIcon(e.target.value)}
                    className="form-select"
                  >
                    <option value="betta">Betta (Estrela)</option>
                    <option value="universidade">Universidade (Chapéu)</option>
                    <option value="ingles">Inglês (Línguas)</option>
                    <option value="holerite">Holerite (Documento)</option>
                    <option value="ponto">Ponto (Relógio)</option>
                    <option value="rh">RH (Usuários)</option>
                    <option value="treinamento">Treinamento (Troféu)</option>
                    <option value="comunicado">Comunicado (Megafone)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <div>
                {!isNew && (
                  <button
                    type="button"
                    onClick={() => handleDelete(editingCard.id)}
                    className="btn-danger-outline"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Excluir
                  </button>
                )}
              </div>
              <div className="modal-footer-right">
                <button
                  type="button"
                  onClick={() => setEditingCard(null)}
                  className="btn-secondary"
                  style={{ padding: '8px 14px', fontSize: '12px' }}
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={!editTitle.trim()}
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
    </div>
  );
}
