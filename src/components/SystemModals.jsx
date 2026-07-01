import { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Send, 
  Sparkles, 
  GraduationCap, 
  Play, 
  Award, 
  FileText, 
  Download, 
  Printer, 
  Clock, 
  Calendar, 
  User, 
  Briefcase, 
  Upload, 
  CheckCircle2, 
  ChevronRight,
  TrendingUp,
  Megaphone,
  BookOpen,
  Users
} from 'lucide-react';

export default function SystemModals({ activeSystemId, onClose, userName }) {
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  if (!activeSystemId) return null;

  return (
    <div 
      onClick={handleBackdropClick}
      className="modal-overlay"
      style={{ userSelect: 'none' }}
    >
      <div 
        className="modal-container"
        style={{ maxWidth: '640px', height: '80vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: 0 }}
      >
        {/* Header */}
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: 'white', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-color)' }}>
              {getSystemHeaderIcon(activeSystemId)}
            </div>
            <div>
              <h3 style={{ fontSize: '15px', color: 'var(--text-main)', margin: 0, fontWeight: '700' }}>
                {getSystemName(activeSystemId)}
              </h3>
              <p style={{ fontSize: '11px', color: 'var(--text-light)', margin: '2px 0 0 0', fontWeight: '500' }}>
                {getSystemSubtitle(activeSystemId)}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="modal-close-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div style={{ flex: 1, overflowY: 'auto', backgroundColor: 'var(--bg-color)', padding: '24px' }}>
          {renderSystemContent(activeSystemId, userName)}
        </div>
      </div>
    </div>
  );
}

// Helpers
function getSystemName(id) {
  switch (id) {
    case 'betta': return 'Betta AI';
    case 'universidade': return 'Universidade Noovi';
    case 'ingles': return 'Inglês Edu';
    case 'holerite': return 'Holerite Digital';
    case 'ponto': return 'Bate Ponto Noovi';
    case 'rh': return 'Portal de RH';
    case 'treinamentos': return 'Meus Treinamentos';
    case 'comunicados': return 'Central de Comunicados';
    default: return 'Sistema Integrado';
  }
}

function getSystemSubtitle(id) {
  switch (id) {
    case 'betta': return 'Inteligência Artificial corporativa Noovi';
    case 'universidade': return 'Portal de treinamentos e desenvolvimento';
    case 'ingles': return 'Plataforma de inglês corporativo';
    case 'holerite': return 'Consulta e controle de contracheques';
    case 'ponto': return 'Registro de jornada e folha eletrônica';
    case 'rh': return 'Portal do colaborador e solicitações corporativas';
    case 'treinamentos': return 'Meus cursos e trilhas de desenvolvimento';
    case 'comunicados': return 'Avisos, notícias e comunicados internos';
    default: return 'Serviço ativo';
  }
}

function getSystemHeaderIcon(id) {
  switch (id) {
    case 'betta':
      return <span style={{ fontSize: '16px', fontWeight: '700' }}>&beta;</span>;
    case 'universidade':
      return <GraduationCap className="w-5 h-5" />;
    case 'ingles':
      return <span style={{ fontSize: '11px', fontWeight: '900' }}>EN</span>;
    case 'holerite':
      return <FileText className="w-5 h-5" />;
    case 'ponto':
      return <Clock className="w-5 h-5" />;
    case 'rh':
      return <Users className="w-5 h-5" />;
    case 'treinamentos':
      return <TrendingUp className="w-5 h-5" />;
    case 'comunicados':
      return <Megaphone className="w-5 h-5" />;
    default:
      return <BookOpen className="w-5 h-5" />;
  }
}

function renderSystemContent(id, userName) {
  switch (id) {
    case 'betta':
      return <BettaAISimulator userName={userName} />;
    case 'universidade':
      return <UniversidadeSimulator />;
    case 'ingles':
      return <InglesEduSimulator />;
    case 'holerite':
      return <HoleriteSimulator userName={userName} />;
    case 'ponto':
      return <BatePontoSimulator />;
    case 'rh':
      return <RHPortalSimulator userName={userName} />;
    case 'treinamentos':
      return <TreinamentosSimulator />;
    case 'comunicados':
      return <ComunicadosSimulator />;
    default:
      return <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--text-light)' }}>Sistema em desenvolvimento.</div>;
  }
}

// 1. BETTA AI SIMULATOR
function BettaAISimulator({ userName }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: `Olá, ${userName}! Sou o Betta, seu assistente de Inteligência Artificial corporativo da Noovi. Como posso ajudar seu dia a dia profissional hoje? Você pode me pedir para redigir e-mails, tirar dúvidas sobre o portal ou consultar ramais!`
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = { id: Date.now(), sender: 'user', text: inputText.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      let aiText = '';
      const promptLower = userMsg.text.toLowerCase();

      if (promptLower.includes('holerite') || promptLower.includes('contracheque') || promptLower.includes('pagamento')) {
        aiText = `Para consultar seu contracheque, você pode acessar o card "Holerite Digital" na tela inicial do Portal Noovi. Nele você verá o detalhamento de ganhos e descontos do mês corrente ou meses anteriores.`;
      } else if (promptLower.includes('ponto') || promptLower.includes('bate') || promptLower.includes('bater')) {
        aiText = `O registro de jornada é feito pelo sistema "Bate Ponto Noovi". Nele você pode registrar sua Entrada, Intervalo e Saída. O sistema atualiza o banco de horas instantaneamente e salva tudo com segurança.`;
      } else if (promptLower.includes('ferias') || promptLower.includes('férias') || promptLower.includes('folga')) {
        aiText = `Você pode solicitar férias de forma rápida e digital acessando o card de "RH" e clicando na aba de "Solicitar Férias". Preencha as datas e clique em Enviar!`;
      } else if (promptLower.includes('email') || promptLower.includes('e-mail') || promptLower.includes('escrever')) {
        aiText = `Com certeza! Aqui está uma sugestão de e-mail formal:\n\n*Assunto: Solicitação de alinhamento de projeto*\n\nPrezada equipe,\nGostaria de propor um breve alinhamento técnico nesta semana para avaliarmos as pendências recentes. Por favor, indiquem seus melhores horários de disponibilidade.\n\nAtenciosamente,\n${userName}`;
      } else {
        aiText = `Entendido! Como sua IA interna da Noovi, estou integrado ao ecossistema de dados para facilitar sua produtividade. Posso ajudar na pesquisa de documentos, rascunhos de relatórios ou guias corporativos de treinamento. O que gostaria de fazer a seguir?`;
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'ai', text: aiText }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '60vh', backgroundColor: 'white', borderRadius: '16px', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {messages.map(msg => (
          <div key={msg.id} style={{ display: 'flex', justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
            <div style={{
              maxWidth: '80%',
              borderRadius: '16px',
              padding: '10px 14px',
              fontSize: '12px',
              lineHeight: '1.5',
              backgroundColor: msg.sender === 'user' ? 'var(--primary-color)' : 'var(--bg-color)',
              color: msg.sender === 'user' ? 'white' : 'var(--text-main)',
              border: msg.sender === 'user' ? 'none' : '1px solid var(--border-color)',
              borderTopRightRadius: msg.sender === 'user' ? 0 : '16px',
              borderTopLeftRadius: msg.sender === 'user' ? '16px' : 0
            }}>
              {msg.text.split('\n').map((para, i) => (
                <p key={i} style={{ margin: i > 0 ? '8px 0 0 0' : 0 }}>{para}</p>
              ))}
            </div>
          </div>
        ))}

        {isTyping && (
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div style={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: '16px', borderTopLeftRadius: 0, padding: '10px 14px', display: 'flex', gap: '4px', alignItems: 'center' }}>
              <span className="dot-jump" style={{ width: '6px', height: '6px', backgroundColor: 'var(--text-light)', borderRadius: '50%', display: 'inline-block' }}></span>
              <span className="dot-jump" style={{ width: '6px', height: '6px', backgroundColor: 'var(--text-light)', borderRadius: '50%', display: 'inline-block', animationDelay: '0.2s' }}></span>
              <span className="dot-jump" style={{ width: '6px', height: '6px', backgroundColor: 'var(--text-light)', borderRadius: '50%', display: 'inline-block', animationDelay: '0.4s' }}></span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSendMessage} style={{ padding: '12px', borderTop: '1px solid var(--border-color)', backgroundColor: 'white', display: 'flex', gap: '8px' }}>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Escreva uma mensagem para o Betta..."
          className="reminder-input"
          style={{ flex: 1 }}
        />
        <button
          type="submit"
          className="btn-add-reminder"
          style={{ width: '36px', height: '36px' }}
        >
          <Send style={{ width: '16px', height: '16px' }} />
        </button>
      </form>
    </div>
  );
}

// 2. UNIVERSIDADE SIMULATOR
function UniversidadeSimulator() {
  const [courses, setCourses] = useState([
    { id: 'c1', title: 'Fundamentos de Cloud Computing Noovi', completion: 60, status: 'cursando' },
    { id: 'c2', title: 'Inovação e Transformação Digital em Escala', completion: 15, status: 'cursando' },
    { id: 'c3', title: 'Metodologias Ágeis para Equipes de Sucesso', completion: 0, status: 'disponivel' },
    { id: 'c4', title: 'Liderança e Comunicação Não-Violenta', completion: 0, status: 'disponivel' }
  ]);

  const handleEnroll = (id) => {
    setCourses(courses.map(course => 
      course.id === id ? { ...course, status: 'cursando', completion: 5 } : course
    ));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ background: 'linear-gradient(135deg, var(--primary-color), var(--primary-hover))', color: 'white', padding: '16px 20px', borderRadius: '16px' }}>
        <h4 style={{ fontSize: '15px', fontWeight: '800', margin: 0 }}>Sua Jornada de Conhecimento</h4>
        <p style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.9)', marginTop: '4px', lineHeight: 1.4, maxWidth: '400px', fontWeight: '500' }}>
          Acelere seu desenvolvimento profissional com cursos exclusivos sobre tecnologia, nuvem, negócios e liderança.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h4 style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Meus Cursos em Andamento</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px' }}>
          {courses.filter(c => c.status === 'cursando').map(course => (
            <div key={course.id} className="right-panel-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}>
              <div>
                <span className="credential-badge" style={{ margin: 0 }}>Universitário</span>
                <h5 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', margin: '8px 0 0 0' }}>{course.title}</h5>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--text-light)', marginBottom: '4px' }}>
                  <span>Progresso</span>
                  <span>{course.completion}%</span>
                </div>
                <div style={{ width: '100%', height: '5px', backgroundColor: 'var(--bg-color)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: `${course.completion}%`, height: '100%', backgroundColor: 'var(--primary-color)', borderRadius: '3px' }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h4 style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Disponíveis para Inscrição</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {courses.filter(c => c.status === 'disponivel').map(course => (
            <div key={course.id} className="right-panel-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <BookOpen style={{ width: '18px', height: '18px' }} />
                </div>
                <div>
                  <h5 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>{course.title}</h5>
                  <p style={{ fontSize: '10px', color: 'var(--text-light)', margin: '2px 0 0 0' }}>Trilha livre • 12 horas totais</p>
                </div>
              </div>
              <button onClick={() => handleEnroll(course.id)} className="btn-primary" style={{ padding: '6px 12px', fontSize: '11px', borderRadius: '8px' }}>
                Matricular-se
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 3. INGLÊS EDU SIMULATOR
function InglesEduSimulator() {
  const [vocabScore, setVocabScore] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [userChoice, setUserChoice] = useState(null);

  const quizQuestions = [
    { question: 'Como traduzimos "Cloud Server" em termos técnicos?', options: ['Servidor Físico', 'Servidor em Nuvem', 'Rede de Cabos', 'Roteador local'], correct: 'Servidor em Nuvem' },
    { question: 'Qual a tradução ideal para "Deliverable" no ambiente corporativo?', options: ['Entregável / Produto final', 'Atraso de cronograma', 'Envio de correio', 'Cancelamento'], correct: 'Entregável / Produto final' },
    { question: 'Como traduzimos "To schedule a meeting"?', options: ['Desmarcar uma reunião', 'Agendar uma reunião', 'Participar de um café', 'Finalizar relatório'], correct: 'Agendar uma reunião' },
    { question: 'O que significa o termo corporativo "Feedback"?', options: ['Comida saudável', 'Retorno de desempenho / Avaliação', 'Aumento de salário', 'Pesquisa de mercado'], correct: 'Retorno de desempenho / Avaliação' }
  ];

  const handleChoice = (opt) => {
    if (answered) return;
    setUserChoice(opt);
    setAnswered(true);
    if (opt === quizQuestions[quizIndex].correct) {
      setVocabScore(prev => prev + 10);
    }
  };

  const handleNextQuestion = () => {
    setAnswered(false);
    setUserChoice(null);
    setQuizIndex((quizIndex + 1) % quizQuestions.length);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', backgroundColor: 'var(--primary-light)', border: '1px solid rgba(255,107,0,0.1)', padding: '16px 20px', borderRadius: '16px' }}>
        <div>
          <span className="credential-badge" style={{ margin: 0 }}>Inglês Corporativo Noovi</span>
          <h4 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)', margin: '8px 0 0 0' }}>Nível Atual: B2 (Upper Intermediate)</h4>
          <p style={{ fontSize: '11px', color: 'var(--text-sub)', margin: '4px 0 0 0' }}>Sua próxima aula presencial de conversação está agendada para Quinta-feira às 10h.</p>
        </div>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '16px', flexShrink: 0 }}>
          B2
        </div>
      </div>

      <div className="right-panel-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--bg-color)', paddingBottom: '10px' }}>
          <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)' }}>Praticar Vocabulário do Dia</span>
          <span style={{ fontSize: '11px', color: 'var(--text-sub)', backgroundColor: 'var(--bg-color)', padding: '4px 8px', borderRadius: '6px', fontWeight: '700' }}>
            Pontos: {vocabScore} pts
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '6px' }}>
          <span style={{ fontSize: '10px', textTransform: 'uppercase', color: 'var(--text-light)', fontWeight: '700' }}>
            Pergunta {quizIndex + 1} de {quizQuestions.length}
          </span>
          <div style={{ backgroundColor: 'var(--bg-color)', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '12px', fontWeight: '700', color: 'var(--text-main)' }}>
            {quizQuestions[quizIndex].question}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '8px', marginTop: '6px' }}>
            {quizQuestions[quizIndex].options.map((opt, i) => {
              const isCorrect = opt === quizQuestions[quizIndex].correct;
              const isChosen = opt === userChoice;
              let extraStyle = {};
              
              if (answered) {
                if (isCorrect) {
                  extraStyle = { backgroundColor: '#22C55E', color: 'white', borderColor: '#22C55E', fontWeight: '700' };
                } else if (isChosen) {
                  extraStyle = { backgroundColor: '#EF4444', color: 'white', borderColor: '#EF4444' };
                } else {
                  extraStyle = { opacity: 0.4, pointerEvents: 'none' };
                }
              }

              return (
                <button
                  key={i}
                  disabled={answered}
                  onClick={() => handleChoice(opt)}
                  className="btn-secondary"
                  style={{ textAlign: 'left', padding: '10px 14px', fontSize: '11px', borderRadius: '8px', ...extraStyle }}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        {answered && (
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
            <button onClick={handleNextQuestion} className="btn-primary" style={{ padding: '6px 12px', fontSize: '11px', borderRadius: '8px' }}>
              Próxima palavra
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// 4. HOLERITE SIMULATOR
function HoleriteSimulator({ userName }) {
  const [selectedMonth, setSelectedMonth] = useState('maio_2024');

  const getPaystubData = (month) => {
    switch (month) {
      case 'abril_2024':
        return { baseSal: 4200.00, vr: 850.00, vt: 250.00, inss: 412.00, irrf: 220.00, bonus: 0.00 };
      case 'marco_2024':
        return { baseSal: 4200.00, vr: 850.00, vt: 250.00, inss: 412.00, irrf: 220.00, bonus: 350.00 };
      default:
        return { baseSal: 4200.00, vr: 850.00, vt: 250.00, inss: 412.00, irrf: 220.00, bonus: 0.00 };
    }
  };

  const data = getPaystubData(selectedMonth);
  const totalEarnings = data.baseSal + data.vr + data.vt + data.bonus;
  const totalDeductions = data.inss + data.irrf;
  const netPay = totalEarnings - totalDeductions;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', backgroundColor: 'white', padding: '12px 16px', border: '1px solid var(--border-color)', borderRadius: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '11px', color: 'var(--text-sub)', fontWeight: '600' }}>Selecionar mês:</span>
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="form-select"
            style={{ width: 'auto', padding: '4px 8px', fontSize: '11px', height: 'auto', borderRadius: '8px' }}
          >
            <option value="maio_2024">Maio de 2024</option>
            <option value="abril_2024">Abril de 2024</option>
            <option value="marco_2024">Março de 2024</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={() => alert('Baixando PDF...')} className="btn-secondary" style={{ padding: '6px 10px', fontSize: '11px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Download style={{ width: '12px', height: '12px' }} />
            <span>Download</span>
          </button>
          <button onClick={() => window.print()} className="btn-secondary" style={{ padding: '6px 10px', fontSize: '11px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Printer style={{ width: '12px', height: '12px' }} />
            <span>Imprimir</span>
          </button>
        </div>
      </div>

      <div style={{ backgroundColor: 'white', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--bg-color)', paddingBottom: '12px' }}>
          <div>
            <h4 style={{ fontSize: '12px', color: 'var(--primary-color)', fontWeight: '800', margin: 0 }}>NOOVI CLOUD EXPERIENCE LTDA</h4>
            <p style={{ fontSize: '9px', color: 'var(--text-light)', margin: '2px 0 0 0' }}>CNPJ: 12.345.678/0001-90 • São Paulo, SP</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '9px', fontWeight: '700', backgroundColor: 'var(--bg-color)', padding: '4px 8px', borderRadius: '6px', border: '1px solid var(--border-color)', display: 'inline-block' }}>
              DEMONSTRATIVO
            </span>
            <p style={{ fontSize: '9px', color: 'var(--text-light)', margin: '4px 0 0 0' }}>Ref: {selectedMonth.replace('_', ' ').toUpperCase()}</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', backgroundColor: 'var(--bg-color)', padding: '10px', borderRadius: '10px', fontSize: '10px' }}>
          <div>
            <span style={{ color: 'var(--text-light)', display: 'block' }}>Colaborador</span>
            <span style={{ fontWeight: '700', color: 'var(--text-main)', marginTop: '2px', display: 'block' }}>{userName}</span>
          </div>
          <div>
            <span style={{ color: 'var(--text-light)', display: 'block' }}>Cargo</span>
            <span style={{ fontWeight: '700', color: 'var(--text-main)', marginTop: '2px', display: 'block' }}>Especialista Cloud Júnior</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '11px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', fontWeight: '700', color: 'var(--text-light)', borderBottom: '1px solid var(--bg-color)', paddingBottom: '4px' }}>
            <span>Descrição</span>
            <span style={{ textAlign: 'right' }}>Proventos</span>
            <span style={{ textAlign: 'right' }}>Descontos</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', padding: '4px 0', borderBottom: '1px solid var(--bg-color)' }}>
            <span>Salário Base</span>
            <span style={{ textAlign: 'right', color: 'var(--text-sub)' }}>+{data.baseSal.toFixed(2)}</span>
            <span style={{ textAlign: 'right', color: 'var(--text-light)' }}>-</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', padding: '4px 0', borderBottom: '1px solid var(--bg-color)' }}>
            <span>Vale Refeição</span>
            <span style={{ textAlign: 'right', color: 'var(--text-sub)' }}>+{data.vr.toFixed(2)}</span>
            <span style={{ textAlign: 'right', color: 'var(--text-light)' }}>-</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', padding: '4px 0', borderBottom: '1px solid var(--bg-color)' }}>
            <span>Vale Transporte</span>
            <span style={{ textAlign: 'right', color: 'var(--text-sub)' }}>+{data.vt.toFixed(2)}</span>
            <span style={{ textAlign: 'right', color: 'var(--text-light)' }}>-</span>
          </div>

          {data.bonus > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', padding: '4px 0', borderBottom: '1px solid var(--bg-color)' }}>
              <span style={{ color: 'var(--primary-color)', fontWeight: '700' }}>Prêmio Inovação</span>
              <span style={{ textAlign: 'right', color: 'var(--text-sub)' }}>+{data.bonus.toFixed(2)}</span>
              <span style={{ textAlign: 'right', color: 'var(--text-light)' }}>-</span>
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', padding: '4px 0', borderBottom: '1px solid var(--bg-color)' }}>
            <span>INSS</span>
            <span style={{ textAlign: 'right', color: 'var(--text-light)' }}>-</span>
            <span style={{ textAlign: 'right', color: '#EF4444' }}>-{data.inss.toFixed(2)}</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', padding: '4px 0', borderBottom: '1px solid var(--bg-color)' }}>
            <span>IRRF</span>
            <span style={{ textAlign: 'right', color: 'var(--text-light)' }}>-</span>
            <span style={{ textAlign: 'right', color: '#EF4444' }}>-{data.irrf.toFixed(2)}</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.2fr', fontSize: '11px', borderTop: '2px solid var(--primary-color)', paddingTop: '12px' }}>
          <div>
            <span style={{ color: 'var(--text-light)', fontSize: '9px' }}>Total Proventos</span>
            <span style={{ fontWeight: '700', color: 'var(--text-sub)', display: 'block', marginTop: '2px' }}>R$ {totalEarnings.toFixed(2)}</span>
          </div>
          <div>
            <span style={{ color: 'var(--text-light)', fontSize: '9px' }}>Total Descontos</span>
            <span style={{ fontWeight: '700', color: '#EF4444', display: 'block', marginTop: '2px' }}>R$ {totalDeductions.toFixed(2)}</span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ color: 'var(--primary-color)', fontSize: '9px', fontWeight: '700' }}>Líquido a Receber</span>
            <span style={{ fontWeight: '800', color: 'var(--primary-color)', display: 'block', marginTop: '2px', fontSize: '13px' }}>R$ {netPay.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 5. BATE PONTO SIMULATOR
function BatePontoSimulator() {
  const [status, setStatus] = useState('not_started');
  const [punches, setPunches] = useState(() => {
    const saved = localStorage.getItem('noovi_ponto_punches');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('noovi_ponto_punches', JSON.stringify(punches));
  }, [punches]);

  const handlePunch = (type) => {
    const timeStr = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    let label = '';
    
    switch (type) {
      case 'entrada':
        label = `Entrada registrada às ${timeStr}`;
        setStatus('working');
        break;
      case 'intervalo_inicio':
        label = `Início Intervalo registrado às ${timeStr}`;
        setStatus('break');
        break;
      case 'intervalo_fim':
        label = `Retorno Intervalo registrado às ${timeStr}`;
        setStatus('working');
        break;
      case 'saida':
        label = `Saída registrada às ${timeStr}`;
        setStatus('not_started');
        break;
    }

    setPunches([label, ...punches]);
  };

  const handleClearPunches = () => {
    setPunches([]);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ backgroundColor: 'white', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <span className="credential-badge" style={{ marginBottom: '16px' }}>
          Status: {status === 'not_started' ? 'Fora do Expediente' : status === 'working' ? 'Em Expediente' : 'Em Intervalo'}
        </span>

        <ClockBigDisplay />

        <div style={{ display: 'flex', gap: '10px', marginTop: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {status === 'not_started' && (
            <button onClick={() => handlePunch('entrada')} className="btn-primary">
              Registrar Entrada
            </button>
          )}

          {status === 'working' && (
            <>
              <button onClick={() => handlePunch('intervalo_inicio')} className="btn-secondary" style={{ backgroundColor: '#6B7280', color: 'white', borderColor: '#6B7280' }}>
                Iniciar Intervalo
              </button>
              <button onClick={() => handlePunch('saida')} className="btn-primary" style={{ backgroundColor: '#EF4444' }}>
                Registrar Saída
              </button>
            </>
          )}

          {status === 'break' && (
            <button onClick={() => handlePunch('intervalo_fim')} className="btn-primary">
              Retornar do Intervalo
            </button>
          )}
        </div>
      </div>

      <div className="right-panel-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--bg-color)', paddingBottom: '10px' }}>
          <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)' }}>Marcações de Hoje</span>
          {punches.length > 0 && (
            <button onClick={handleClearPunches} style={{ background: 'none', border: 'none', color: '#EF4444', fontSize: '11px', cursor: 'pointer', fontWeight: '600' }}>
              Limpar marcas
            </button>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '180px', overflowY: 'auto' }}>
          {punches.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '24px 0', fontSize: '11px', color: 'var(--text-light)' }}>
              Nenhuma batida efetuada hoje.
            </div>
          ) : (
            punches.map((punch, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 10px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: '10px', fontSize: '11px' }}>
                <CheckCircle2 style={{ width: '14px', height: '14px', color: '#22C55E', flexShrink: 0 }} />
                <span>{punch}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function ClockBigDisplay() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <span style={{ fontFamily: 'monospace', fontSize: '32px', fontWeight: '800', color: 'var(--text-main)' }}>
      {time.toLocaleTimeString('pt-BR')}
    </span>
  );
}

// 6. RH PORTAL SIMULATOR
function RHPortalSimulator({ userName }) {
  const [activeTab, setActiveTab] = useState('ferias');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [vacationLogs, setVacationLogs] = useState([]);

  const handleRequestVacation = (e) => {
    e.preventDefault();
    if (!startDate || !endDate) return;
    const formattedLog = `Férias de ${new Date(startDate).toLocaleDateString('pt-BR')} a ${new Date(endDate).toLocaleDateString('pt-BR')} (Aguardando Aprovação)`;
    setVacationLogs([formattedLog, ...vacationLogs]);
    setStartDate('');
    setEndDate('');
    alert('Sua solicitação de férias foi cadastrada e enviada ao RH!');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', gap: '6px', padding: '6px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
        <button
          onClick={() => setActiveTab('ferias')}
          className={`btn-secondary ${activeTab === 'ferias' ? 'active' : ''}`}
          style={{ flex: 1, padding: '8px', border: 'none', backgroundColor: activeTab === 'ferias' ? 'var(--primary-color)' : 'transparent', color: activeTab === 'ferias' ? 'white' : 'var(--text-sub)', borderRadius: '8px' }}
        >
          Férias
        </button>
        <button
          onClick={() => setActiveTab('beneficios')}
          className={`btn-secondary ${activeTab === 'beneficios' ? 'active' : ''}`}
          style={{ flex: 1, padding: '8px', border: 'none', backgroundColor: activeTab === 'beneficios' ? 'var(--primary-color)' : 'transparent', color: activeTab === 'beneficios' ? 'white' : 'var(--text-sub)', borderRadius: '8px' }}
        >
          Benefícios
        </button>
        <button
          onClick={() => setActiveTab('atestado')}
          className={`btn-secondary ${activeTab === 'atestado' ? 'active' : ''}`}
          style={{ flex: 1, padding: '8px', border: 'none', backgroundColor: activeTab === 'atestado' ? 'var(--primary-color)' : 'transparent', color: activeTab === 'atestado' ? 'white' : 'var(--text-sub)', borderRadius: '8px' }}
        >
          Atestado
        </button>
      </div>

      {activeTab === 'ferias' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <form onSubmit={handleRequestVacation} className="right-panel-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Nova Solicitação de Férias</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '9px', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase' }}>Início</label>
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="form-input" style={{ padding: '6px 10px', fontSize: '11px' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '9px', fontWeight: '700', color: 'var(--text-light)', textTransform: 'uppercase' }}>Fim</label>
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="form-input" style={{ padding: '6px 10px', fontSize: '11px' }} />
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '6px' }}>
              <button type="submit" className="btn-primary" style={{ padding: '6px 12px', fontSize: '11px', borderRadius: '8px' }}>Enviar</button>
            </div>
          </form>

          <div className="right-panel-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Histórico Recente</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {vacationLogs.length === 0 ? (
                <p style={{ fontSize: '11px', color: 'var(--text-light)', textAlign: 'center', padding: '12px 0', margin: 0 }}>Nenhuma solicitação em andamento.</p>
              ) : (
                vacationLogs.map((log, idx) => (
                  <div key={idx} style={{ padding: '8px 10px', backgroundColor: 'var(--primary-light)', border: '1px solid rgba(255,107,0,0.1)', borderRadius: '10px', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--primary-color)', borderRadius: '50%' }}></span>
                    <span>{log}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'beneficios' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div className="right-panel-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '32px', height: '32px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px', fontSize: '10px', fontWeight: '800' }}>VR</div>
              <div>
                <h5 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Vale Refeição Corporate</h5>
                <p style={{ fontSize: '9px', color: 'var(--text-light)', margin: '2px 0 0 0' }}>Flash Benefícios • Mensal</p>
              </div>
            </div>
            <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--primary-color)' }}>R$ 850,00</span>
          </div>

          <div className="right-panel-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '32px', height: '32px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px', fontSize: '10px', fontWeight: '800' }}>SA</div>
              <div>
                <h5 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Seguro Saúde Amil</h5>
                <p style={{ fontSize: '9px', color: 'var(--text-light)', margin: '2px 0 0 0' }}>Nacional Premium</p>
              </div>
            </div>
            <span style={{ fontSize: '9px', fontWeight: '700', color: '#22C55E', backgroundColor: '#DCFCE7', padding: '3px 8px', borderRadius: '6px' }}>Ativo</span>
          </div>
        </div>
      )}

      {activeTab === 'atestado' && (
        <div style={{ backgroundColor: 'white', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '24px', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
          <Upload style={{ width: '36px', height: '36px', color: 'var(--primary-color)' }} />
          <div>
            <h5 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Enviar Atestado Médico</h5>
            <p style={{ fontSize: '10px', color: 'var(--text-light)', margin: '2px 0 0 0' }}>Suporta PDF, PNG ou JPG (Max 5MB)</p>
          </div>
          <button onClick={() => alert('Seletor de arquivos...')} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '11px', borderRadius: '8px' }}>
            Procurar Arquivo
          </button>
        </div>
      )}
    </div>
  );
}

// 7. TREINAMENTOS SIMULATOR
function TreinamentosSimulator() {
  const list = [
    { title: 'Treinamento Geral em LGPD e Segurança da Informação', duration: '2h', date: 'Obrigatório até 30/06' },
    { title: 'Ambientes Multicloud e Arquiteturas Modernas de Containers', duration: '6h', date: 'Recomendado' },
    { title: 'IA Generativa e Prompt Engineering no dia a dia Corporativo', duration: '4h', date: 'Recomendado' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {list.map((item, idx) => (
        <div key={idx} className="right-panel-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '12px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Play className="w-4 h-4 fill-current" />
            </div>
            <div>
              <h5 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>{item.title}</h5>
              <p style={{ fontSize: '10px', color: 'var(--text-light)', margin: '2px 0 0 0' }}>Duração: {item.duration} • {item.date}</p>
            </div>
          </div>
          <button onClick={() => alert('Iniciando player...')} className="credential-action-btn" style={{ padding: '4px' }}>
            <ChevronRight style={{ width: '16px', height: '16px' }} />
          </button>
        </div>
      ))}
    </div>
  );
}

// 8. COMUNICADOS SIMULATOR
function ComunicadosSimulator() {
  const bulletins = [
    { title: 'Nova política de Home Office e Horários Flexíveis Noovi', date: 'Postado em 14/05/2024', desc: 'Prezados colaboradores, a partir do próximo mês, nossa política híbrida passa a contar com o modelo híbrido flexível de 2 dias remotos de livre escolha.' },
    { title: 'Aviso de Manutenção programada nos Servidores de TI', date: 'Postado em 11/05/2024', desc: 'Nossos servidores internos de repositórios passarão por manutenção de segurança neste Sábado entre 00:00 e 04:00.' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {bulletins.map((item, idx) => (
        <div key={idx} className="right-panel-card" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <h5 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', margin: 0, flex: 1, paddingRight: '12px' }}>{item.title}</h5>
            <span style={{ fontSize: '9px', color: 'var(--text-light)' }}>{item.date}</span>
          </div>
          <p style={{ fontSize: '11px', color: 'var(--text-sub)', margin: 0, lineHeight: 1.5 }}>{item.desc}</p>
        </div>
      ))}
    </div>
  );
}
