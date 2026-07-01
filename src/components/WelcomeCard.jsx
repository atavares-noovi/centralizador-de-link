import { Sparkles, ArrowRight } from 'lucide-react';

export default function WelcomeCard() {
  const illustrationUrl = '/src/assets/images/welcome_illustration_1782231020134.jpg';

  return (
    <div id="portal-welcome-card" className="welcome-card" style={{
      background: 'linear-gradient(135deg, #FFF5EE 0%, #FFEADB 100%)',
      border: '1px solid rgba(255, 107, 0, 0.15)',
      color: 'var(--text-main)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'relative',
      overflow: 'hidden',
      padding: '24px 32px',
      borderRadius: '24px'
    }}>
      {/* Decorative Circles */}
      <div style={{ position: 'absolute', top: '-40px', left: '-40px', width: '120px', height: '120px', backgroundColor: 'rgba(255,107,0,0.04)', borderRadius: '50%', filter: 'blur(20px)' }}></div>
      <div style={{ position: 'absolute', bottom: '-40px', right: '30%', width: '160px', height: '160px', backgroundColor: 'rgba(255,138,61,0.04)', borderRadius: '50%', filter: 'blur(30px)' }}></div>

      {/* Main Content */}
      <div className="welcome-card-content" style={{ flex: 1, zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '12px' }}>
        <div className="welcome-card-badge">
          <Sparkles style={{ width: '14px', height: '14px' }} />
          <span>Portal Corporativo</span>
        </div>
        
        <h2 className="welcome-card-title" style={{ fontSize: '24px', color: 'var(--text-main)', margin: 0, fontWeight: '800' }}>
          Bem-vindo(a) ao seu portal!
        </h2>
        
        <p className="welcome-card-text" style={{ fontSize: '13px', color: 'var(--text-sub)', margin: 0, lineHeight: 1.6 }}>
          Aqui você encontra tudo o que precisa para o seu dia a dia.
          Explore, conecte-se e aproveite!
        </p>

        <div style={{ paddingTop: '8px' }}>
          <button 
            onClick={() => {
              const url = 'https://ai.studio/build';
              window.open(url, '_blank');
            }}
            className="btn-primary"
          >
            <span>Central de Ajuda</span>
            <ArrowRight style={{ width: '14px', height: '14px' }} />
          </button>
        </div>
      </div>

      {/* Right Side Illustration */}
      <div style={{ width: '200px', height: '140px', position: 'relative', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
        <img
          src={illustrationUrl}
          referrerPolicy="no-referrer"
          alt="Corporative Illustration"
          style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '16px' }}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
            const parent = e.currentTarget.parentElement;
            if (parent) {
              const svg = document.createElement('div');
              svg.className = 'w-full h-full flex items-center justify-center';
              svg.style.width = '100%';
              svg.style.height = '100%';
              svg.innerHTML = `
                <svg viewBox="0 0 200 120" style="width: 100%; height: 100%; color: var(--primary-color);">
                  <rect x="20" y="20" width="160" height="80" rx="10" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="2"/>
                  <circle cx="100" cy="50" r="15" fill="currentColor" fill-opacity="0.2"/>
                  <rect x="70" y="75" width="60" height="8" rx="4" fill="currentColor" fill-opacity="0.4"/>
                  <rect x="85" y="88" width="30" height="5" rx="2" fill="currentColor" fill-opacity="0.3"/>
                  <path d="M40 90 L160 90" stroke="currentColor" stroke-width="2"/>
                </svg>
              `;
              parent.appendChild(svg);
            }
          }}
        />
      </div>
    </div>
  );
}
