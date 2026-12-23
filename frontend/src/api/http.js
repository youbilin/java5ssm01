// 统一请求封装：基于 fetch，自动过滤空查询参数、解析 Result<T> 并在失败时抛出 Error

const BASE_URL = (import.meta.env.VITE_API_BASE || '').replace(/\/$/, '')

function buildUrl(path, query) {
  const url = `${BASE_URL}${path}`
  if (!query) return url
  const params = new URLSearchParams()
  Object.keys(query).forEach((key) => {
    const value = query[key]
    if (value !== undefined && value !== null && value !== '') {
      params.append(key, value)
    }
  })
  const qs = params.toString()
  return qs ? `${url}?${qs}` : url
}

async function request(method, path, { query, body } = {}) {
  const options = { method, headers: {} }
  if (body !== undefined) {
    options.headers['Content-Type'] = 'application/json'
    options.body = JSON.stringify(body)
  }

  let response
  try {
    response = await fetch(buildUrl(path, query), options)
  } catch (e) {
    throw new Error('网络异常，请确认后端服务已启动')
  }

  if (!response.ok) {
    throw new Error(`请求失败（HTTP ${response.status}）`)
  }

  let payload
  try {
    payload = await response.json()
  } catch (e) {
    throw new Error('服务端返回的数据格式异常')
  }

  if (!payload || payload.code !== 1) {
    throw new Error((payload && payload.msg) || '操作失败')
  }
  return payload
}

export const get = (path, query) => request('GET', path, { query })
export const post = (path, body) => request('POST', path, { body })
export const put = (path, body) => request('PUT', path, { body })
export const del = (path) => request('DELETE', path)