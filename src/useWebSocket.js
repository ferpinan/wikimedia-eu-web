import { useEffect, useState } from 'react'
import { Client } from '@stomp/stompjs'

const initialStats = {
  articleRanking: [],
  editCount: 0,
  recentArticles: [],
  userRanking: [],
}

const statPeriods = {
  daily: '/topic/daily-stats',
  monthly: '/topic/monthly-stats',
  yearly: '/topic/yearly-stats',
  allTime: '/topic/alltime-stats',
}

function getStats(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return null

  return {
    articleRanking: Array.isArray(payload.articleRanking) ? payload.articleRanking : [],
    editCount: Number.isFinite(payload.editCount) ? payload.editCount : 0,
    recentArticles: Array.isArray(payload.recentArticles) ? payload.recentArticles : [],
    userRanking: Array.isArray(payload.userRanking) ? payload.userRanking : [],
  }
}

function useWebSocket() {
  const [statsByPeriod, setStatsByPeriod] = useState(() =>
    Object.fromEntries(Object.keys(statPeriods).map((period) => [period, initialStats])),
  )
  const [loadingByPeriod, setLoadingByPeriod] = useState(() =>
    Object.fromEntries(Object.keys(statPeriods).map((period) => [period, true])),
  )

  useEffect(() => {
    const client = new Client({
      brokerURL: 'wss://ferpinan.eus/stats-ws',
      // brokerURL: 'ws://localhost:8080/stats-ws',
      reconnectDelay: 5000,
      heartbeatIncoming: 10000,
      heartbeatOutgoing: 10000,
    })

    client.onConnect = () => {
      Object.entries(statPeriods).forEach(([period, destination]) => {
        client.subscribe(destination, (message) => {
          try {
            const stats = getStats(JSON.parse(message.body))
            if (!stats) return

            setStatsByPeriod((currentStats) => ({ ...currentStats, [period]: stats }))
            setLoadingByPeriod((currentLoading) => ({ ...currentLoading, [period]: false }))
          } catch {
            // Keep the last valid snapshot if a malformed message arrives.
          }
        })
      })
    }

    client.activate()

    return () => {
      void client.deactivate()
    }
  }, [])

  return { statsByPeriod, loadingByPeriod }
}

export default useWebSocket