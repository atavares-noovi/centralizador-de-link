import { useState } from 'react';
import { Award, MessageSquare, GraduationCap, Calendar, X, Clock, ArrowRight } from 'lucide-react';

const defaultNews = [
  {
    id: 'news-1',
    category: 'Institucional',
    title: 'Noovi é destaque em inovação e transformação digital',
    date: '12 de maio de 2024',
    content: 'A Noovi conquistou destaque internacional na última semana durante a cúpula de tecnologia e transformação digital. O prêmio reconhece nossos esforços contínuos em otimizar e levar soluções em nuvem eficientes e humanas para empresas de todos os setores. Agradecemos a todos os colaboradores que fazem parte dessa conquista diária!',
    readTime: '3 min de leitura'
  },
  {
    id: 'news-2',
    category: 'Comunicado',
    title: 'Novo canal de atendimento para colaboradores',
    date: '10 de maio de 2024',
    content: 'A partir de hoje, está no ar o novo Canal de Atendimento de RH focado em solucionar suas dúvidas sobre holerites, férias, benefícios e plano de carreira de forma instantânea. Você pode entrar em contato diretamente pelo Portal Noovi no ramal 400 ou no card RH do menu de Acessos Rápidos.',
    readTime: '2 min de leitura'
  },
  {
    id: 'news-3',
    category: 'Treinamento',
    title: 'Confira os novos cursos disponíveis na Universidade',
    date: '08 de maio de 2024',
    content: 'Temos o orgulho de lançar 4 novas trilhas de capacitação voltadas à Inteligência Artificial aplicada ao trabalho, Metodologia de Projetos Ágeis, Inglês para Negócios e Comunicação Não-Violenta. Acesse o card "Universidade Noovi" ou o painel de Treinamentos para garantir sua vaga.',
    readTime: '5 min de leitura'
  }
];

export default function NewsSection() {
  const [selectedNews, setSelectedNews] = useState(null);

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Institucional':
        return <Award className="w-5 h-5 text-white" />;
      case 'Comunicado':
        return <MessageSquare className="w-5 h-5 text-white" />;
      case 'Treinamento':
        return <GraduationCap className="w-5 h-5 text-white" />;
      default:
        return <Award className="w-5 h-5 text-white" />;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="section-title-bar">
        <h2 className="section-title">
          Notícias em destaque
        </h2>
        <button
          onClick={() => {
            alert('Você será redirecionado para o hub completo de notícias.');
          }}
          className="btn-copy-field"
          style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
        >
          <span>Ver todas</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
        {defaultNews.map((news) => (
          <div
            key={news.id}
            id={`news-card-${news.id}`}
            onClick={() => setSelectedNews(news)}
            className="quick-access-card"
            style={{
              flexDirection: 'row',
              alignItems: 'flex-start',
              textAlign: 'left',
              padding: '20px',
              gap: '16px'
            }}
          >
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '14px',
              backgroundColor: 'var(--primary-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 10px rgba(255,107,0,0.15)',
              flexShrink: 0
            }}>
              {getCategoryIcon(news.category)}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1, minWidth: 0 }}>
              <span style={{ fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', color: 'var(--primary-color)', letterSpacing: '0.5px' }}>
                {news.category}
              </span>
              
              <h3 style={{ fontSize: '14px', color: 'var(--text-main)', margin: 0, lineHeight: 1.4, fontWeight: '700', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                {news.title}
              </h3>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: 'var(--text-light)', marginTop: '4px' }}>
                <Calendar style={{ width: '12px', height: '12px' }} />
                <span>{news.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedNews && (
        <div className="modal-overlay" onClick={() => setSelectedNews(null)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '560px' }}>
            <div className="modal-header">
              <div className="credential-badge" style={{ margin: 0 }}>
                {selectedNews.category}
              </div>
              <button
                onClick={() => setSelectedNews(null)}
                className="modal-close-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="modal-body" style={{ gap: '16px' }}>
              <h2 style={{ fontSize: '20px', color: 'var(--text-main)', fontWeight: '800', lineHeight: 1.3, margin: 0 }}>
                {selectedNews.title}
              </h2>

              <div style={{ display: 'flex', gap: '16px', fontSize: '11px', color: 'var(--text-light)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)', padding: '8px 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar style={{ width: '12px', height: '12px' }} />
                  <span>{selectedNews.date}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock style={{ width: '12px', height: '12px' }} />
                  <span>{selectedNews.readTime}</span>
                </div>
              </div>

              <div style={{ fontSize: '13px', color: 'var(--text-sub)', lineHeight: 1.6, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <p style={{ margin: 0 }}>{selectedNews.content}</p>
                <p style={{ margin: 0 }}>Fique sempre ligado em nossa central de comunicações corporativas para novidades frequentes sobre treinamentos, eventos e ações institucionais que impactam positivamente nosso dia a dia!</p>
              </div>
            </div>

            <div className="modal-footer" style={{ justifyContent: 'flex-end', borderTop: 'none', paddingTop: 0 }}>
              <button
                onClick={() => setSelectedNews(null)}
                className="btn-primary"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
