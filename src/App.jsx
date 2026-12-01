import wikikontaLogo from './assets/Wikikonta.png'
import './App.css'
import useWebSocket from "./useWebSocket.js";

function App() {
    const todaysStats = useWebSocket();

    return (
        <>
            <section id="center">
                <div className="hero">
                    <img src={wikikontaLogo} className="base" alt=""/>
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
                                <a href={`https://eu.wikipedia.org/wiki/Lankide_eztabaida:${user.name}`}
                                   target={"_blank"}>
                                    <li key={user.name}>
                                        <span className="rank">#{i + 1}</span>
                                        <span className="name">{user.name}</span>
                                        <span className="score">{user.score}</span>
                                    </li>
                                </a>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4>Top Aldatutako artikuluak</h4>
                        <ul className="score-list">
                            {todaysStats.articleRanking.map((article, i) => (
                                <a href={`https://eu.wikipedia.org/wiki/${article.name}`}
                                   target={"_blank"}>
                                    <li key={article.name}>
                                        <span className="rank">#{i + 1}</span>
                                        <span className="name">{article.name}</span>
                                        <span className="score">{article.score}</span>
                                    </li>
                                </a>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4>Aldatutako Azken artikuluak</h4>
                        <ul className="score-list">
                            {todaysStats.recentArticles.slice(0, 10).map((article, i) => (
                                <a href={`https://eu.wikipedia.org/wiki/${article.name}`} target={"_blank"}>
                                    <li key={article.name}>
                                        <span className="rank">#{i + 1}</span>
                                        <span className="name">{article.name}</span>
                                    </li>
                                </a>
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
                    <h2>Dokumentazioa eta kodea</h2>
                    <p>Bota galdera, edo bertsoa hobe</p>
                    <ul>
                        <li>
                            <a href="https://github.com/ferpinan/wikimedia-eu-consumer" target="_blank">
                                <svg
                                    className="button-icon"
                                    role="presentation"
                                    aria-hidden="true"
                                >
                                    <use href="/icons.svg#github-icon"></use>
                                </svg>
                                Consumer
                            </a>
                        </li>
                        <li>
                            <a href="https://github.com/ferpinan/wikimedia-eu-stream" target="_blank">
                                <svg
                                    className="button-icon"
                                    role="presentation"
                                    aria-hidden="true"
                                >
                                    <use href="/icons.svg#github-icon"></use>
                                </svg>
                                Stream
                            </a>
                        </li>
                        <li>
                            <a href="https://github.com/ferpinan/wikimedia-eu-api" target="_blank">
                                <svg
                                    className="button-icon"
                                    role="presentation"
                                    aria-hidden="true"
                                >
                                    <use href="/icons.svg#github-icon"></use>
                                </svg>
                                Api
                            </a>
                        </li>
                        <li>
                            <a href="https://github.com/ferpinan/wikimedia-eu-web" target="_blank">
                                <svg
                                    className="button-icon"
                                    role="presentation"
                                    aria-hidden="true"
                                >
                                    <use href="/icons.svg#github-icon"></use>
                                </svg>
                                Web
                            </a>
                        </li>
                    </ul>
                </div>
                <div id="social">
                    <svg className="icon" role="presentation" aria-hidden="true">
                        <use href="/icons.svg#social-icon"></use>
                    </svg>
                    <h2>Egilea</h2>
                    <p>@ferpinan</p>
                    <ul>
                        <li>
                            <a href="https://github.com/ferpinan" target="_blank">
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
                            <a href="https://discord.gg/KMSwy7tDXv" target="_blank">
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
                    </ul>
                </div>
            </section>

            <div className="ticks"></div>
            <section id="spacer"></section>
        </>
    )
}

export default App
