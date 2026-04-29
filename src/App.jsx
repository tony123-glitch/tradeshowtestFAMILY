import { useEffect } from 'react'

function App() {
  useEffect(() => {
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Select all elements that need the fade-in animation
    const animatedElements = document.querySelectorAll('.fade-in, .memory-card');

    // Add staggered delay for memory cards if they appear at the same time
    animatedElements.forEach((el, index) => {
        if (el.classList.contains('memory-card')) {
            el.classList.add('fade-in'); // Ensure it has the base class
            el.style.transitionDelay = `${index * 0.1}s`;
        }
        observer.observe(el);
    });

    return () => {
        animatedElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  const handleVibrate = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
    if (window.navigator && window.navigator.vibrate) {
        window.navigator.vibrate(50); // Small subtle vibration
    }
  };

  return (
    <>
      <div className="background-effects">
          <div className="glow-orb orb-1"></div>
          <div className="glow-orb orb-2"></div>
          <div className="glow-orb orb-3"></div>
      </div>

      <main className="container">
          {/* Hero Section */}
          <header className="hero fade-in">
              <div className="hero-content glass-panel">
                  <h1 className="title">A Keepsake<br/><span>of Love</span></h1>
                  <p className="subtitle">Every tap brings you closer to the moments that matter most.</p>
                  <div className="divider"></div>
                  <p className="description">Cherish your family memories, beautifully preserved and always with you on your NFC bracelet.</p>
              </div>
          </header>

          {/* Gallery Section */}
          <section className="gallery fade-in">
              <div className="gallery-grid">
                  {/* Memory Card 1 */}
                  <div className="memory-card">
                      <div className="image-wrapper">
                          <img src="/fampics/momholdingnewborn.webp" alt="A beautiful moment holding a newborn baby" loading="lazy" />
                          <div className="image-overlay"></div>
                      </div>
                      <div className="memory-caption">
                          <h3>New Beginnings</h3>
                          <p>The purest kind of love.</p>
                      </div>
                  </div>

                  {/* Memory Card 2 */}
                  <div className="memory-card">
                      <div className="image-wrapper">
                          <img src="/fampics/grandkids.webp" alt="Grandkids smiling together" loading="lazy" />
                          <div className="image-overlay"></div>
                      </div>
                      <div className="memory-caption">
                          <h3>Joyful Hearts</h3>
                          <p>Smiles that light up the world.</p>
                      </div>
                  </div>

                  {/* Memory Card 3 */}
                  <div className="memory-card">
                      <div className="image-wrapper">
                          <img src="/fampics/kidhavingfujnn.webp" alt="Child having fun and playing" loading="lazy" />
                          <div className="image-overlay"></div>
                      </div>
                      <div className="memory-caption">
                          <h3>Endless Laughter</h3>
                          <p>Making memories every day.</p>
                      </div>
                  </div>

                  {/* Memory Card 4 */}
                  <div className="memory-card">
                      <div className="image-wrapper">
                          <img src="/fampics/familytuff.jpg" alt="A strong family bond" loading="lazy" />
                          <div className="image-overlay"></div>
                      </div>
                      <div className="memory-caption">
                          <h3>Family Ties</h3>
                          <p>Together is a beautiful place to be.</p>
                      </div>
                  </div>
              </div>
          </section>

          {/* Footer Section */}
          <footer className="footer fade-in">
              <div className="glass-panel">
                  <h2>Your Moments, Forever</h2>
                  <p>Designed with love, accessed with a simple tap.</p>
                  <button className="action-btn" onClick={handleVibrate}>Back to Top</button>
              </div>
          </footer>
      </main>
    </>
  )
}

export default App
