import heroImg from '../../assets/hero.png';
import './Home.css';

interface HomeProps {
    alIrALogin: () => void;
}

export const Home = ({ alIrALogin }: HomeProps) => {
    return (
        <div className="home-container">
            <section className="hero-section">
                <div className="hero-text">
                    <span className="hero-badge">Música en vivo • Cúcuta</span>
                    <h1 className="hero-title">Paíto Eventos</h1>
                    <p className="hero-subtitle">
                        Conectamos organizadores de eventos con solistas, bandas y DJs. 
                        Encuentra el talento musical ideal para tu celebración de forma directa y gratuita.
                    </p>
                    <div className="hero-actions">
                        <button onClick={alIrALogin} className="btn-primary">
                            Iniciar Sesión / Ingresar
                        </button>
                    </div>
                </div>

                <div className="hero-image-box">
                    <img 
                        src={heroImg} 
                        alt="Paíto Eventos música en vivo" 
                        className="hero-image" 
                    />
                </div>
            </section>
        </div>
    );
};
