import { useEffect, useState } from 'react'
import { Client } from '@stomp/stompjs'

const initialStats = {
  articleRanking: [],
  editCount: 0,
  recentArticles: [],
  userRanking: [],
}

function getStats(payload) {
  if (!payload || typeof payload !== 'object') return initialStats

  return {
    articleRanking: Array.isArray(payload.articleRanking) ? payload.articleRanking : [],
    editCount: Number.isFinite(payload.editCount) ? payload.editCount : 0,
    recentArticles: Array.isArray(payload.recentArticles) ? payload.recentArticles : [],
    userRanking: Array.isArray(payload.userRanking) ? payload.userRanking : [],
  }
}

function useWebSocket() {
  const [stats, setStats] = useState(initialStats)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const client = new Client({
      brokerURL: 'wss://ferpinan.eus/stats-ws',
      reconnectDelay: 5000,
      heartbeatIncoming: 10000,
      heartbeatOutgoing: 10000,
    })

    client.onConnect = () => {
      client.subscribe('/topic/daily-stats', (message) => {
        try {
          const payload = JSON.parse(message.body)
          if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return

          setStats(getStats(payload))
          setIsLoading(false)
        } catch {
          // Keep the last valid snapshot if a malformed message arrives.
        }
      })
    }

    client.activate()

    return () => {
      void client.deactivate()
    }
  }, [])

  return { stats, isLoading }
}

export default useWebSocket