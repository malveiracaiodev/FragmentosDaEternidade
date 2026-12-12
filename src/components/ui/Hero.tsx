import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import videoBg from "../../assets/background.mp4";
import headerImg from "../../assets/header.png";
import "../../styles/hero.css";

const PROGRESS_STORAGE_KEY = "eryon_reading_progress";

export function Hero(): React.JSX.Element {
    const navigate = useNavigate();
    const [savedRoute, setSavedRoute] = useState<string | null>(null);

    useEffect(() => {
        try {
            const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
            if (!raw) return;

            const parsed = JSON.parse(raw) as { route?: string; chapterSlug?: string };
            if (parsed.route) {
                setSavedRoute(parsed.route);
            } else if (parsed.chapterSlug) {
                setSavedRoute(`/historia/${parsed.chapterSlug}`);
            }
        } catch {
            setSavedRoute(null);
        }
    }, []);

    function handleOpenStory(): void {
        navigate("/historia");
    }

    function handleContinueReading(): void {
        navigate(savedRoute || "/historia/capitulo-1");
    }

    return (
        <div className="hero-wrapper">
            <div className="main-logo-container">
                <img
                    src={headerImg}
                    alt="Eryon Chronicles"
                    className="main-logo-img"
                />
            </div>

            <section className="hero">
                <video autoPlay loop muted playsInline className="hero-video-bg" aria-hidden="true">
                    <source src={videoBg} type="video/mp4" />
                </video>

                <div className="hero-overlay" aria-hidden="true" />

                <div className="hero-particles" aria-hidden="true">
                    {Array.from({ length: 8 }).map((_, index) => (
                        <span key={index} />
                    ))}
                </div>

                <div className="hero-panel">
                    <div className="hero-panel-header">
                        <span>✦</span>
                        <h2>Sua Jornada</h2>
                    </div>

                    <button className="hero-action primary" onClick={handleOpenStory}>
                        ▶ Iniciar Jornada
                    </button>

                    <button className="hero-action secondary" onClick={handleContinueReading}>
                        ⟳ Continuar de Onde Parou
                    </button>
                </div>
            </section>
        </div>
    );
}

export default Hero;
