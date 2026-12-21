export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}

export interface AdminAuthData {
  authenticated: boolean
}

const UNIFIED_TOKEN_KEY = 'admin_token'
const LEGACY_TOKEN_KEYS = [
  'apikey_admin_token',
  'shortlink_admin_token',
  'image_admin_token',
  'site_report_admin_token',
]

let cachedAdminToken: string | null = null

export const getApiBaseUrl = () => import.meta.env.VITE_API_BASE_URL || ''

export const getAdminToken = (): string | null => {
  if (cachedAdminToken) return cachedAdminToken
  try {
    const direct = localStorage.getItem(UNIFIED_TOKEN_KEY)
    if (direct) {
      cachedAdminToken = direct
      return direct
    }
    for (const key of LEGACY_TOKEN_KEYS) {
      const legacy = localStorage.getItem(key)
      if (legacy) {
        cachedAdminToken = legacy
        localStorage.setItem(UNIFIED_TOKEN_KEY, legacy)
        return legacy
      }
    }
  } catch {
    // ignore storage errors in restricted contexts
  }
  return null
}

export const setAdminToken = (token: string) => {
  cachedAdminToken = token
  try {
    localStorage.setItem(UNIFIED_TOKEN_KEY, token)
    for (const key of LEGACY_TOKEN_KEYS) {
      localStorage.removeItem(key)
    }
  } catch {
    // ignore storage errors in restricted contexts
  }
}

export const clearAdminToken = () => {
  cachedAdminToken = null
  try {
    localStorage.removeItem(UNIFIED_TOKEN_KEY)
    for (const key of LEGACY_TOKEN_KEYS) {
      localStorage.removeItem(key)
    }
  } catch {
    // ignore storage errors in restricted contexts
  }
}

export const verifyAdminToken = async (token: string): Promise<ApiResponse<AdminAuthData>> => {
  const trimmedToken = token.trim()
  if (!trimmedToken) return { success: false, error: '请输入管理员密码' }

  try {
    const response = await fetch(`${getApiBaseUrl()}/api/auth/admin`, {
      headers: { Authorization: `Bearer ${trimmedToken}` },
    })
    const result = await response.json() as ApiResponse<AdminAuthData>
    if (!response.ok && !result.error) return { success: false, error: 'Unauthorized' }
    return result
  } catch {
    return { success: false, error: '网络错误' }
  }
}
