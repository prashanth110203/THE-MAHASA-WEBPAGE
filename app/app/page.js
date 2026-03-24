import Link from "next/link";

export default function Home() {
  return (
    <div className="homeContainer">
      {/* 1. Hero Section */}
      <section className="heroSection" style={{ marginTop: '40px' }}>
        <h1 className="massiveHeadline">
          Startup ideas &amp; <br />
          frameworks <br />
          <span className="heroHighlight"><span>to help you win</span></span> <br />
          on the internet.
        </h1>
      </section>

      {/* 2. Newsletter Section */}
      <section className="newsletterSection">
        <p className="descriptionText" style={{ color: '#555', marginBottom: '24px' }}>
          I write a weekly letter called <strong>THE MAHASA Letter</strong>. It's jam-packed with free training frameworks, career-defining systems, and insights into building scalable SaaS.
        </p>
        <p className="descriptionText" style={{ color: '#555', marginBottom: '32px' }}>
          <strong>10,000+</strong> professionals enjoy reading it. You probably will too.
        </p>
        
        <div style={{ marginTop: '48px' }}>
          <p className="descriptionText" style={{ fontSize: '1.1rem', color: '#555', marginBottom: '12px' }}>
            You can subscribe below to get access to <strong>THE MAHASA Letter</strong>
          </p>
          <form className="subscribeForm" style={{ display: 'flex', gap: '8px', maxWidth: '440px', background: '#f5f5f5', padding: '4px', borderRadius: '4px', border: '1px solid #ddd' }}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="emailInput" 
              style={{ flex: 1, border: 'none', background: 'transparent', padding: '12px', fontSize: '1rem', outline: 'none', color: '#666' }}
              required 
            />
            <button 
              type="submit" 
              className="subscribeBtn" 
              style={{ background: '#e0e0e0', color: '#333', border: '1px solid #999', borderRadius: '2px', padding: '8px 20px', fontSize: '0.95rem', fontWeight: '600', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.8)', cursor: 'pointer' }}
            >
              Subscribe
            </button>
          </form>
          <div style={{ marginTop: '16px', color: '#145DD1', fontWeight: '700', fontSize: '1.2rem' }}>
            500+ <span style={{ color: '#888', fontWeight: '400', fontSize: '1.1rem' }}>career-defining frameworks shared since 2022</span>
          </div>
        </div>
      </section>

      {/* 3. Training Verticals */}
      <section className="guideSection" style={{ marginTop: '80px' }}>
        <h3 style={{ fontSize: '1.2rem', color: '#888', textTransform: 'none', marginBottom: '24px', fontWeight: '600' }}>Training Verticals</h3>
        <div className="guideList">
          <Link href="/training/healthcare" className="guideCard">
            <h3 className="guideTitle">Healthcare Domain Mastery</h3>
            <p className="guideMeta">The exact playbook for navigate the US Healthcare ecosystem, claims lifecycle, and HIPAA compliance.</p>
          </Link>
          <Link href="/training/logistics" className="guideCard">
            <h3 className="guideTitle">Logistics &amp; SCM Excellence</h3>
            <p className="guideMeta">Master the multi-trillion dollar global logistics ecosystem — from warehouse optimization to TMS.</p>
          </Link>
          <Link href="/training/banking" className="guideCard">
            <h3 className="guideTitle">Banking &amp; Fintech Guide</h3>
            <p className="guideMeta">Comprehensive workflow for core banking, payments (ISO 20022), and risk management.</p>
          </Link>
        </div>
      </section>

      {/* 4. Podcast Section */}
      <section className="podcastSection" style={{ marginTop: '80px' }}>
        <h3 style={{ fontSize: '1.2rem', color: '#888', textTransform: 'none', marginBottom: '24px', fontWeight: '600' }}>Listen to my podcast</h3>
        
        <div style={{ background: '#121212', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '20px', maxWidth: '600px', color: '#fff' }}>
          <div style={{ width: '80px', height: '80px', background: '#145DD1', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
             <img src="/logo.png" alt="Podcast" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ flex: 1 }}>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '4px', color: '#fff' }}>Modern Domain Mastery for the AI Age</h4>
            <div style={{ fontSize: '0.85rem', color: '#888', display: 'flex', gap: '12px' }}>
              <span>Mar 24 · THE MAHASA Podcast</span>
            </div>
            <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <button style={{ background: '#333', border: 'none', color: '#fff', padding: '4px 12px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '700' }}>Preview</button>
              <div style={{ display: 'flex', gap: '12px', marginLeft: 'auto', alignItems: 'center' }}>
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="#1DB954" xmlns="http://www.w3.org/2000/svg">
                   <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.496 17.306c-.215.353-.675.465-1.028.249-2.853-1.743-6.444-2.138-10.672-1.171-.403.092-.809-.163-.902-.566-.092-.403.163-.809.566-.902 4.629-1.058 8.591-.617 11.787 1.336.353.215.465.675.249 1.028zm1.464-3.259c-.271.44-.848.577-1.288.307-3.264-2.007-8.242-2.59-12.103-1.417-.492.15-1.018-.127-1.168-.619-.15-.492.127-1.018.619-1.168 4.417-1.34 9.904-.69 13.633 1.601.44.27.577.847.307 1.288zm.139-3.414c-3.914-2.324-10.364-2.539-14.131-1.393-.601.182-1.235-.164-1.417-.765-.182-.601.164-1.235.765-1.417 4.321-1.312 11.439-1.055 15.955 1.625.54.32.716 1.017.396 1.557-.32.541-1.017.717-1.557.396-.007 0-.007 0 0 0z"/>
                 </svg>
                 <button style={{ background: 'white', borderRadius: '50%', width: '32px', height: '32px', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>▶</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Client Success Stories */}
      <section className="portfolioSection" style={{ marginTop: '80px', marginBottom: '80px' }}>
        <h3 style={{ fontSize: '1.2rem', color: '#888', textTransform: 'none', marginBottom: '8px', fontWeight: '600' }}>Client Success Stories</h3>
        <p style={{ fontSize: '1.1rem', color: '#888', marginBottom: '32px' }}>Case studies from THE MAHASHA portfolio</p>
        
        <div className="guideList">
          <Link href="/projects" className="guideCard" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <div style={{ width: '48px', height: '48px', background: '#f5f5f5', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>🏥</div>
            <div>
              <h3 className="guideTitle" style={{ fontSize: '1.8rem', marginBottom: '4px' }}>MediConnect</h3>
              <p className="guideMeta" style={{ fontSize: '1.1rem' }}>Patient management system for decentralized clinical trials.</p>
            </div>
          </Link>

          <Link href="/projects" className="guideCard" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <div style={{ width: '48px', height: '48px', background: '#121212', color: '#fff', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '1.2rem' }}>LOGI</div>
            <div>
              <h3 className="guideTitle" style={{ fontSize: '1.8rem', marginBottom: '4px' }}>LogisTrack</h3>
              <p className="guideMeta" style={{ fontSize: '1.1rem' }}>Real-time GPS tracking and route optimization for logistics fleets.</p>
            </div>
          </Link>

          <Link href="/saas" className="guideCard" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <div style={{ width: '48px', height: '48px', background: '#f0f9ff', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>🤖</div>
            <div>
              <h3 className="guideTitle" style={{ fontSize: '1.8rem', marginBottom: '4px' }}>Med-Audit AI</h3>
              <p className="guideMeta" style={{ fontSize: '1.1rem' }}>Automated HIPAA compliance engine and claims auditing SaaS.</p>
            </div>
          </Link>

          <Link href="/saas" className="guideCard" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <div style={{ width: '48px', height: '48px', background: '#fff1f2', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>💳</div>
            <div>
              <h3 className="guideTitle" style={{ fontSize: '1.8rem', marginBottom: '4px' }}>ISO 20022 Schema-Gen</h3>
              <p className="guideMeta" style={{ fontSize: '1.1rem' }}>Accelerate your migration to modern payment standards.</p>
            </div>
          </Link>
        </div>
      </section>

      {/* 6. Footer Socials */}
      <section className="footerSocialSection" style={{ marginTop: '80px' }}>
        <h3 style={{ fontSize: '1.2rem', color: '#888', textTransform: 'none', marginBottom: '24px', fontWeight: '600' }}>Find and follow me over here</h3>
        <div className="socialTextLinks">
          <a href="#" className="socialTextLink" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
             <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.045 4.126H5.078z"/></svg>
             Twitter
          </a>
          <a href="#" className="socialTextLink" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
             <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
             Youtube
          </a>
          <a href="#" className="socialTextLink" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
             <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg>
             LinkedIn
          </a>
          <a href="#" className="socialTextLink" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
             <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.332 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.332-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058 1.646-.07 4.85-.07zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.272 2.69.072 7.053.014 8.333 0 8.741 0 12s.014 3.667.072 4.947c.2 4.353 2.615 6.768 6.97 6.97 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.351-.2 6.765-2.611 6.97-6.97.058-1.28.072-1.689.072-4.948s-.014-3.667-.072-4.947c-.2-4.351-2.611-6.765-6.97-6.97C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4.162 4.162 0 1 1 0-8.324A4.162 4.162 0 0 1 12 16zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
             Instagram
          </a>
        </div>
      </section>

      <footer className="mainFooter">
        <p className="copyright">©themahasa 2026</p>
        <div className="logoWrapper" style={{ width: "230px", maxWidth: "100%", marginTop: "12px" }}>
          <img 
            src="/logo.png" 
            alt="THE MAHASA" 
            className="framerImage"
          />
        </div>
      </footer>
    </div>
  );
}
