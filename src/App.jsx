import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import useWebSocket from "./useWebSocket.js";

function App() {
    const todaysStats = useWebSocket();

    return (
        <>
            <section id="center">
                <div className="hero">
                    <img src={heroImg} className="base" width="170" height="179" alt=""/>
                    <img src={reactLogo} className="framework" alt="React logo"/>
                    <img src={viteLogo} className="vite" alt="Vite logo"/>
                </div>

                <button
                    className="counter"
                >
                    Gaurko egunean aldatu diren Euskerazko artikuluak {todaysStats.editCount} dira
                </button>
                <div className={"today-ranking"}>
                    <div>
                        <h4>Top Aldatzaileak</h4>
                        <ul className="score-list">
                            {todaysStats.userRanking.map((user, i) => (
                                <li key={user.name}>
                                    <span className="rank">#{i + 1}</span>
                                    <span className="name">{user.name}</span>
                                    <span className="score">{user.score}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4>Top Aldatutako artikuluak</h4>
                        <ul className="score-list">
                            {todaysStats.articleRanking.map((article, i) => (
                                <li key={article.name}>
                                    <span className="rank">#{i + 1}</span>
                                    <span className="name">{article.name}</span>
                                    <span className="score">{article.score}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4>Aldatutako Azken artikuluak</h4>
                        <ul className="score-list">
                            {todaysStats.recentArticles.slice(0,10).map((article, i) => (
                                <li key={article.name}>
                                    <span className="rank">#{i + 1}</span>
                                    <span className="name">{article.name}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <div className="ticks"></div>

            <section id="next-steps">
                <div id="docs">
                    <svg className="icon" role="presentation" aria-hidden="true">
                        <use href="/icons.svg#documentation-icon"></use>
                    </svg>
                    <h2>Documentation</h2>
                    <p>Your questions, answered</p>
                    <ul>
                        <li>
                            <a href="https://vite.dev/" target="_blank">
                                <img className="logo" src={viteLogo} alt=""/>
                                Explore Vite
                            </a>
                        </li>
                        <li>
                            <a href="https://react.dev/" target="_blank">
                                <img className="button-icon" src={reactLogo} alt=""/>
                                Learn more
                            </a>
                        </li>
                    </ul>
                </div>
                <div id="social">
                    <svg className="icon" role="presentation" aria-hidden="true">
                        <use href="/icons.svg#social-icon"></use>
                    </svg>
                    <h2>Connect with us</h2>
                    <p>Join the Vite community</p>
                    <ul>
                        <li>
                            <a href="https://github.com/vitejs/vite" target="_blank">
                                <svg
                                    className="button-icon"
                                    role="presentation"
                                    aria-hidden="true"
                                >
                                    <use href="/icons.svg#github-icon"></use>
                                </svg>
                                GitHub
                            </a>
                        </li>
                        <li>
                            <a href="https://chat.vite.dev/" target="_blank">
                                <svg
                                    className="button-icon"
                                    role="presentation"
                                    aria-hidden="true"
                                >
                                    <use href="/icons.svg#discord-icon"></use>
                                </svg>
                                Discord
                            </a>
                        </li>
                        <li>
                            <a href="https://x.com/vite_js" target="_blank">
                                <svg
                                    className="button-icon"
                                    role="presentation"
                                    aria-hidden="true"
                                >
                                    <use href="/icons.svg#x-icon"></use>
                                </svg>
                                X.com
                            </a>
                        </li>
                        <li>
                            <a href="https://bsky.app/profile/vite.dev" target="_blank">
                                <svg
                                    className="button-icon"
                                    role="presentation"
                                    aria-hidden="true"
                                >
                                    <use href="/icons.svg#bluesky-icon"></use>
                                </svg>
                                Bluesky
                            </a>
                        </li>
                    </ul>
                </div>
            </section>

            <div className="ticks"></div>
            <section id="spacer"></section>
        </>
    )
}

export default App
