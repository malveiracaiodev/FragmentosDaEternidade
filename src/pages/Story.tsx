import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Book, Chapter } from "../types/chapter";
import { cena1 } from "../data/LivroI/chapters/capitulo1/Cena1";
import { cena2 } from "../data/LivroI/chapters/capitulo1/Cena2";
import { cena3 } from "../data/LivroI/chapters/capitulo1/Cena3";
import "../styles/story.css";

const ERYON_BOOKS: Book[] = [
    {
        id: "caleb-fate",
        title: "Caleb Fate",
        subtitle: "Livro I • A Jornada Inicial",
        description: "Explore as memórias fragmentadas e os primeiros passos de Caleb em Eryon.",
        status: "active",
        chapters: [
            {
                id: 1,
                number: 1,
                title: "O Silêncio",
                description: "Cada fragmento guarda uma memória. Descubra os primeiros passos de Caleb.",
                status: "available",
                scenes: [
                    {
                        id: cena1.id,
                        title: `Cena 1: ${cena1.title}`,
                        order: cena1.order,
                        duration: "Leitura / Vídeo",
                        isUnlocked: true,
                        cutscenes: cena1.cutscenes
                    },
                    {
                        id: cena2.id,
                        title: `Cena 2: ${cena2.title}`,
                        order: cena2.order,
                        duration: "Leitura / Vídeo",
                        isUnlocked: true,
                        cutscenes: cena2.cutscenes
                    },
                    {
                        id: cena3.id,
                        title: `Cena 3: ${cena3.title}`,
                        order: cena3.order,
                        duration: "Leitura / Vídeo",
                        isUnlocked: true,
                        cutscenes: cena3.cutscenes
                    },
                ]
            },
            {
                id: 2,
                number: 2,
                title: "Próximo Capítulo",
                description: "Em breve...",
                status: "coming_soon",
                scenes: []
            }
        ]
    },
    {
        id: "proximos-livros",
        title: "Próximos Livros",
        subtitle: "Livros Futuros",
        description: "Novos arcos e desdobramentos do multiverso em breve.",
        status: "locked",
        chapters: []
    }
];

export default function Story() {
    const navigate = useNavigate();
    const trackRef = useRef<HTMLDivElement | null>(null);

    const [selectedBookId, setSelectedBookId] = useState<string>("caleb-fate");
    const [activeChapterId, setActiveChapterId] = useState<string | number>(1);

    const activeBook = ERYON_BOOKS.find((b) => b.id === selectedBookId) ?? ERYON_BOOKS[0];
    const activeChapter: Chapter | undefined = activeBook.chapters.find(
        (ch) => ch.id === activeChapterId
    );

    const scrollTrack = (direction: "left" | "right") => {
        if (!trackRef.current) return;
        const offset = direction === "left" ? -280 : 280;
        trackRef.current.scrollBy({ left: offset, behavior: "smooth" });
    };

    return (
        <main className="story-page-container">
            <style>{`
                .eryon-books-bar {
                    width: 100%;
                    max-width: 1100px;
                    display: flex;
                    flex-direction: row;
                    gap: 12px;
                    overflow-x: auto;
                    padding-bottom: 4px;
                    scrollbar-width: none;
                }
                .eryon-books-bar::-webkit-scrollbar { display: none; }

                .eryon-book-pill {
                    flex: 0 0 auto;
                    min-width: 205px;
                    padding: 12px 16px;
                    border-radius: 14px;
                    border: 1px solid rgba(0, 255, 255, 0.25);
                    background: rgba(10, 22, 34, 0.85);
                    color: #fff;
                    text-align: left;
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                    cursor: pointer;
                    transition: all 0.25s ease;
                }
                .eryon-book-pill span {
                    font-size: 0.72rem;
                    color: #9adfff;
                }
                .eryon-book-pill strong {
                    font-size: 1rem;
                    color: #fff;
                }
                .eryon-book-pill.active {
                    border-color: #00ffff;
                    background: rgba(0, 255, 255, 0.14);
                    box-shadow: 0 0 18px rgba(0, 255, 255, 0.28);
                }
                .eryon-book-pill.locked {
                    opacity: 0.45;
                    cursor: not-allowed;
                }

                .eryon-hud-carousel {
                    width: 100%;
                    max-width: 1100px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 14px 10px;
                    border-radius: 20px;
                    background: rgba(6, 15, 24, 0.9);
                    border: 1px solid rgba(0, 255, 255, 0.3);
                    box-shadow: inset 0 0 24px rgba(0, 255, 255, 0.07);
                    box-sizing: border-box;
                }

                .eryon-hud-arrow {
                    flex: 0 0 38px;
                    height: 145px;
                    border-radius: 12px;
                    border: 1px solid rgba(0, 255, 255, 0.35);
                    background: rgba(0, 255, 255, 0.08);
                    color: #00ffff;
                    font-size: 1.8rem;
                    font-weight: bold;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    text-shadow: 0 0 10px rgba(0, 255, 255, 0.8);
                }

                .eryon-hud-track {
                    flex: 1;
                    display: flex;
                    flex-direction: row;
                    gap: 14px;
                    overflow-x: auto;
                    scroll-snap-type: x mandatory;
                    scroll-behavior: smooth;
                    padding: 4px;
                    scrollbar-width: none;
                }
                .eryon-hud-track::-webkit-scrollbar { display: none; }

                .eryon-hud-card {
                    flex: 0 0 255px;
                    min-height: 165px;
                    scroll-snap-align: start;
                    background: linear-gradient(160deg, rgba(16, 38, 56, 0.92), rgba(7, 14, 22, 0.96));
                    border: 1px solid rgba(0, 255, 255, 0.25);
                    border-radius: 16px;
                    padding: 16px;
                    box-sizing: border-box;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    gap: 8px;
                    cursor: pointer;
                    transition: all 0.25s ease;
                }
                .eryon-hud-card.selected {
                    border-color: #00ffff;
                    box-shadow: 0 0 20px rgba(0, 255, 255, 0.3);
                    background: linear-gradient(160deg, rgba(0, 255, 255, 0.16), rgba(8, 18, 28, 0.96));
                }
                .eryon-hud-card.coming-soon {
                    opacity: 0.5;
                    cursor: default;
                }
                .eryon-hud-card h2 {
                    margin: 2px 0;
                    font-size: 1.2rem;
                    color: #fff;
                }
                .eryon-hud-card p {
                    margin: 0;
                    font-size: 0.84rem;
                    color: #c7d9e6;
                    line-height: 1.4;
                }
                .eryon-hud-hint {
                    font-size: 0.78rem;
                    color: #00ffff;
                    font-weight: 600;
                    margin-top: auto;
                }

                .eryon-scenes-panel {
                    width: 100%;
                    max-width: 1100px;
                    background: rgba(8, 18, 28, 0.88);
                    border: 1px solid rgba(0, 255, 255, 0.24);
                    border-radius: 18px;
                    padding: 16px;
                    box-sizing: border-box;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }
                .eryon-scenes-panel h3 {
                    margin: 0;
                    font-size: 1rem;
                    color: #9adfff;
                }
                .eryon-scenes-track {
                    display: flex;
                    flex-direction: row;
                    gap: 12px;
                    overflow-x: auto;
                    scroll-snap-type: x mandatory;
                    padding-bottom: 4px;
                    scrollbar-width: none;
                }
                .eryon-scenes-track::-webkit-scrollbar { display: none; }
                .eryon-scenes-track .scene-item-card {
                    flex: 0 0 230px;
                    scroll-snap-align: start;
                }

                @media (max-width: 768px) {
                    .eryon-hud-arrow { display: none; }
                    .eryon-hud-card { flex: 0 0 235px; min-height: 150px; }
                    .eryon-scenes-track .scene-item-card { flex: 0 0 215px; }
                }
            `}</style>

            <div className="chapter-guide-header">
                <h1>Guia de Episódios</h1>
                <p>Escolha um livro, deslize pelos capítulos e abra qualquer cena livremente.</p>
            </div>

            {/* Seletor horizontal de livros */}
            <div className="eryon-books-bar">
                {ERYON_BOOKS.map((book) => {
                    const isSelected = book.id === activeBook.id;
                    const isLocked = book.status === "locked";

                    return (
                        <button
                            key={book.id}
                            type="button"
                            disabled={isLocked}
                            onClick={() => {
                                setSelectedBookId(book.id);
                                const firstAvailable = book.chapters.find((c) => c.status !== "coming_soon");
                                if (firstAvailable) setActiveChapterId(firstAvailable.id);
                            }}
                            className={`eryon-book-pill ${isSelected ? "active" : ""} ${isLocked ? "locked" : ""}`}
                        >
                            <span>{book.subtitle}</span>
                            <strong>{book.title} {isLocked ? "🔒" : ""}</strong>
                        </button>
                    );
                })}
            </div>

            {/* Carrossel horizontal de capítulos */}
            <div className="eryon-hud-carousel">
                <button
                    type="button"
                    aria-label="Capítulo anterior"
                    onClick={() => scrollTrack("left")}
                    className="eryon-hud-arrow"
                >
                    ‹
                </button>

                <div ref={trackRef} className="eryon-hud-track">
                    {activeBook.chapters.map((chapter) => {
                        const isComingSoon = chapter.status === "coming_soon";
                        const isSelected = chapter.id === activeChapterId && !isComingSoon;

                        return (
                            <div
                                key={chapter.id}
                                onClick={() => !isComingSoon && setActiveChapterId(chapter.id)}
                                className={`eryon-hud-card ${isSelected ? "selected" : ""} ${isComingSoon ? "coming-soon" : ""}`}
                            >
                                <span className="chapter-number">Capítulo {chapter.number}</span>
                                <h2>{chapter.title}</h2>
                                <p>{chapter.description}</p>

                                {!isComingSoon ? (
                                    <span className="eryon-hud-hint">
                                        {chapter.scenes.length} cenas disponíveis →
                                    </span>
                                ) : (
                                    <span className="eryon-hud-hint">Em breve...</span>
                                )}
                            </div>
                        );
                    })}
                </div>

                <button
                    type="button"
                    aria-label="Próximo capítulo"
                    onClick={() => scrollTrack("right")}
                    className="eryon-hud-arrow"
                >
                    ›
                </button>
            </div>

            {/* Faixa horizontal das cenas do capítulo selecionado */}
            {activeChapter && activeChapter.status !== "coming_soon" && (
                <section className="eryon-scenes-panel">
                    <h3>
                        Cenas — Capítulo {activeChapter.number}: {activeChapter.title}
                    </h3>

                    <div className="eryon-scenes-track">
                        {activeChapter.scenes.map((scene) => (
                            <div
                                key={scene.id}
                                onClick={() => navigate(`/historia/${activeChapter.id}/${scene.id}`)}
                                className="scene-item-card"
                            >
                                <div className="scene-details">
                                    <h4>{scene.title}</h4>
                                    {scene.duration && <span>⏱ {scene.duration}</span>}
                                </div>
                                <button
                                    type="button"
                                    className="play-chapter-btn"
                                >
                                    Iniciar Cena ▶
                                </button>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </main>
    );
}
