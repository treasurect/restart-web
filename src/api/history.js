import request from './request'

export function getChinaHistory() {
  return request.get('/api/ext/history/china')
}

export function getEuropeHistory() {
  return request.get('/api/ext/history/europe')
}

export function getUSAHistory() {
  return request.get('/api/ext/history/usa')
}

export function getRussiaHistory() {
  return request.get('/api/ext/history/russia')
}
