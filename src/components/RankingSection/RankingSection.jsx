import './RankingSection.css'

const wikiUrl = (title, discussion = false) =>
  `https://eu.wikipedia.org/wiki/${discussion ? 'Lankide_eztabaida:' : ''}${encodeURIComponent(title.replaceAll(' ', '_'))}`

function RankingList({ title, items, type = 'article', showScore = true }) {
  return (
    <div className="ranking-list">
      <h2>{title}</h2>
      <ol className="score-list">
        {items.map((item, index) => (
          <li key={item.name}>
            <a
              href={wikiUrl(item.name, type === 'user')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="rank">#{index + 1}</span>
              <span className="name">{item.name}</span>
              {showScore && item.score !== undefined && (
                <span className="score">{item.score}</span>
              )}
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}

function RankingSection({ period, periodDescription, stats, isLoading }) {
  if (isLoading) {
    return (
      <div className="stats-loading" role="status" aria-live="polite">
        <span className="loading-spinner" aria-hidden="true" />
        <span>Konektatzen eta estatistikak kargatzen...</span>
      </div>
    )
  }

  return (
    <div className="period-content">
      <p className="counter">
        {periodDescription} aldatutako Euskarazko artikuluak: {stats.editCount}
      </p>
      <section className="today-ranking" aria-label="Estatistika sailkapenak">
        {period === 'daily' && (
          <RankingList
            title="Aldatutako Azken artikuluak"
            items={stats.recentArticles.slice(0, 10)}
            showScore={false}
          />
        )}
        <RankingList title="Top Aldatutako artikuluak" items={stats.articleRanking} />
        <RankingList title="Top Aldatzaileak" items={stats.userRanking} type="user" />
      </section>
    </div>
  )
}

export default RankingSection
