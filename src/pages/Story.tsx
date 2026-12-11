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
        const offset = direction === "left" ? -320 : 320;
        trackRef.current.scrollBy({ left: offset, behavior: "smooth" });
    };

    return (
        <main className="story-page-container">
            <div className="chapter-guide-header">
                <h1>Guia de Episódios</h1>
                <p>Escolha um livro, deslize pelos capítulos e abra qualquer cena livremente.</p>
            </div>

            {/* Seletor horizontal de livros */}
            <div className="books-horizontal-bar">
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
                            className={`book-pill-btn ${isSelected ? "active" : ""} ${isLocked ? "locked" : ""}`}
                        >
                            <span>{book.subtitle}</span>
                            <strong>{book.title} {isLocked ? "🔒" : ""}</strong>
                        </button>
                    );
                })}
            </div>

            {/* Carrossel horizontal de capítulos */}
            <div className="chapters-carousel-wrapper">
                <button
                    type="button"
                    aria-label="Capítulo anterior"
                    onClick={() => scrollTrack("left")}
                    className="carousel-arrow-btn left"
                >
                    ‹
                </button>

                <div ref={trackRef} className="chapters-horizontal-track">
                    {activeBook.chapters.map((chapter) => {
                        const isComingSoon = chapter.status === "coming_soon";
                        const isSelected = chapter.id === activeChapterId && !isComingSoon;

                        return (
                            <div
                                key={chapter.id}
                                onClick={() => !isComingSoon && setActiveChapterId(chapter.id)}
                                className={`chapter-horizontal-card ${isSelected ? "selected" : ""} ${isComingSoon ? "coming-soon" : ""}`}
                            >
                                <span className="chapter-number">Capítulo {chapter.number}</span>
                                <h2>{chapter.title}</h2>
                                <p>{chapter.description}</p>

                                {!isComingSoon ? (
                                    <span className="chapter-scenes-hint">
                                        {chapter.scenes.length} cenas disponíveis →
                                    </span>
                                ) : (
                                    <span className="chapter-scenes-hint">Em breve...</span>
                                )}
                            </div>
                        );
                    })}
                </div>

                <button
                    type="button"
                    aria-label="Próximo capítulo"
                    onClick={() => scrollTrack("right")}
                    className="carousel-arrow-btn right"
                >
                    ›
                </button>
            </div>

            {/* Faixa/painel das cenas do capítulo selecionado (sem bloqueios) */}
            {activeChapter && activeChapter.status !== "coming_soon" && (
                <section className="chapter-scenes-drawer">
                    <div className="scenes-drawer-header">
                        <h3>
                            Cenas — Capítulo {activeChapter.number}: {activeChapter.title}
                        </h3>
                    </div>

                    <div className="scenes-horizontal-list">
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
