
import "../styles/home.css";

export function Home({ onStart }) {
    return (
        <main className="home-container">

            <section className="hero">
                <p className="hero-label">YOUR CAREER STARTS HERE</p>

                <h1>
                    Build a Resume That
                    <span> Opens Doors.</span>
                </h1>

                <p className="hero-description">
                    Create a professional resume with ease.
                    Organize your information, showcase your
                    experience, and take the next step in your career.
                </p>

                <button
                    className="hero-btn"
                    onClick={onStart}
                    type="button"
                >
                    Build My Resume →
                </button>

                <p className="hero-note">
                    Simple. Professional. Career-ready.
                </p>
            </section>

            <section className="features">
                <div className="feature-card">
                    <h2>01</h2>
                    <h3>Easy to Use</h3>
                    <p>
                        Enter your information through
                        a simple and organized form.
                    </p>
                </div>

                <div className="feature-card">
                    <h2>02</h2>
                    <h3>Professional Layout</h3>
                    <p>
                        Present your education and
                        experience in a clean format.
                    </p>
                </div>

                <div className="feature-card">
                    <h2>03</h2>
                    <h3>Fully Editable</h3>
                    <p>
                        Review your resume and make
                        changes whenever you need.
                    </p>
                </div>
            </section>

        </main>
    );
}
