import React, { useState, useEffect } from 'react';

// Placeholder logo SVG component (replace with actual SVGs as needed)
const PlaceholderLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg width="100" height="40" viewBox="0 0 100 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="100" height="40" rx="4" fill="#FFFFFF" opacity="0.7"/>
    <text x="50" y="25" fontFamily="Arial" fontSize="16" fill="#000" textAnchor="middle">Logo</text>
  </svg>
);

// Header Section Component
const HeaderSection: React.FC = () => {
  return (
    <section style={{ 
      backgroundColor: '#000000', 
      padding: '80px 20px', 
      textAlign: 'center', 
      minHeight: '50vh', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center' 
    }}>
      <h1 style={{ 
        fontSize: '48px', 
        fontWeight: 'bold', 
        color: '#FFFFFF', 
        margin: '0 0 24px 0', 
        lineHeight: '1.2' 
      }}>
        Landed gives you every hiring advantage.
      </h1>
      <p style={{ 
        fontSize: '20px', 
        color: '#CCCCCC', 
        margin: '0 auto', 
        maxWidth: '600px', 
        lineHeight: '1.5' 
      }}>
        Empower your team with top talent faster and more affordably than ever before.
      </p>
    </section>
  );
};

// Feature Section Component
const FeatureSection: React.FC = () => {
  const features = [
    { title: 'Hire within days.', text: 'Our streamlined process gets you matched with qualified candidates in record time.' },
    { title: 'Save 60-70% on salaries.', text: 'Access premium talent at a fraction of traditional agency costs.' },
    { title: 'Expertly trained.', text: 'All candidates undergo rigorous training tailored to your needs.' }
  ];

  const cards = [
    { title: '70% Average savings on salaries', bgColor: '#00D4FF', textColor: '#000000' },
    { title: '21d Avg time to placement', bgColor: '#00FF88', textColor: '#000000' },
    { title: '4% Replacement rate for Landed talent', bgColor: '#8B00FF', textColor: '#FFFFFF' }
  ];

  return (
    <section style={{ 
      backgroundColor: '#000000', 
      padding: '80px 20px', 
      display: 'grid', 
      gridTemplateColumns: '1fr 1fr', 
      gap: '60px', 
      maxWidth: '1200px', 
      margin: '0 auto' 
    }}>
      {/* Left Column */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
        {features.map((feature, index) => (
          <div key={index} style={{ color: '#FFFFFF' }}>
            <h3 style={{ 
              fontSize: '28px', 
              fontWeight: 'bold', 
              margin: '0 0 12px 0', 
              color: '#FFFFFF' 
            }}>
              {feature.title}
            </h3>
            <p style={{ 
              fontSize: '16px', 
              color: '#CCCCCC', 
              margin: 0, 
              lineHeight: '1.5' 
            }}>
              {feature.text}
            </p>
          </div>
        ))}
      </div>

      {/* Right Column - Card Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {cards.map((card, index) => (
          <div
            key={index}
            style={{
              backgroundColor: card.bgColor,
              color: card.textColor,
              padding: '24px',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: '600',
              textAlign: 'center',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 212, 255, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {card.title}
          </div>
        ))}
        {/* Placeholder Images */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
          <img
            src="https://via.placeholder.com/200x250/000/FFFFFF?text=Professional+1"
            alt="Professional 1"
            style={{
              width: '100%',
              height: '200px',
              borderRadius: '12px',
              objectFit: 'cover',
              transition: 'transform 0.2s ease'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
          />
          <img
            src="https://via.placeholder.com/200x250/000/FFFFFF?text=Professional+2"
            alt="Professional 2"
            style={{
              width: '100%',
              height: '200px',
              borderRadius: '12px',
              objectFit: 'cover',
              transition: 'transform 0.2s ease'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
          />
        </div>
      </div>
    </section>
  );
};

// Testimonial Section Component
const TestimonialSection: React.FC = () => {
  return (
    <section style={{ 
      backgroundColor: '#000000', 
      padding: '60px 20px', 
      textAlign: 'center' 
    }}>
      <p style={{ 
        fontSize: '24px', 
        color: '#FFFFFF', 
        margin: '0 auto 40px auto', 
        maxWidth: '800px', 
        lineHeight: '1.4', 
        fontStyle: 'italic' 
      }}>
        Landed talent is loved by growth-stage marketing teams and top creators.
      </p>
    </section>
  );
};

// Marquee Section Component (Infinite scrolling)
const MarqueeSection: React.FC = () => {
  const logos = Array.from({ length: 10 }, (_, i) => <PlaceholderLogo key={i} className="mx-4 flex-shrink-0" />);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section
      style={{
        backgroundColor: '#000000',
        padding: '40px 20px',
        overflow: 'hidden',
        position: 'relative',
        whiteSpace: 'nowrap'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Forward Marquee */}
      <div
        style={{
          display: 'inline-flex',
          animation: isHovered ? 'none' : 'marquee 30s linear infinite',
          width: 'max-content'
        }}
      >
        {[...logos, ...logos]}
      </div>
      {/* Reverse Marquee */}
      <div
        style={{
          display: 'inline-flex',
          animation: isHovered ? 'none' : 'marquee-reverse 30s linear infinite',
          width: 'max-content',
          marginTop: '20px'
        }}
      >
        {[...logos, ...logos]}
      </div>
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-100%); }
          }
          @keyframes marquee-reverse {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(0); }
          }
        `}
      </style>
    </section>
  );
};

// Main Layout Component
const LandedLayout: React.FC = () => {
  useEffect(() => {
    // Add responsive styles
    const style = document.createElement('style');
    style.textContent = `
      @media (max-width: 768px) {
        .grid-responsive { grid-template-columns: 1fr !important; }
      }
    `;
    document.head.appendChild(style);
    
    // Cleanup function that returns void
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div style={{ backgroundColor: '#000000', fontFamily: 'Arial, sans-serif' }}>
      <HeaderSection />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0' }} className="grid-responsive">
        <FeatureSection />
      </div>
      <TestimonialSection />
      <MarqueeSection />
    </div>
  );
};

export default LandedLayout;