import {
    clearAdminToken as clearSharedAdminToken,
    getAdminToken as getSharedAdminToken,
    getApiBaseUrl,
    setAdminToken as setSharedAdminToken,
    verifyAdminToken,
} from './adminAuthService'

// API密钥管理服务 - 与数据 API 交互
export interface ApiKey {
    id: number
    website: string // 官网 (服务名称)
    mainSite: string // 主站 (URL)
    apiKey: string // 秘钥
    balance: number // 余额
    currency?: string
    provider?: string
    logoUrl?: string
    balanceUpdatedAt?: string
    expiryDate: string // 有效期 (ISO date string)
    createdAt: string // 添加时间
    updatedAt?: string
}

export interface ApiKeyInput {
    website: string
    mainSite: string
    apiKey: string
    balance: number
    currency?: string
    provider?: string
    logoUrl?: string
    expiryDate: string
}

export interface ApiResponse<T> {
    success: boolean
    data?: T
    error?: string
}

class ApiKeyService {
    private baseUrl: string

    constructor() {
        // 在开发环境中使用完整URL，生产环境使用相对路径
        this.baseUrl = getApiBaseUrl()
    }

    // 设置管理员令牌
    setAdminToken(token: string) {
        setSharedAdminToken(token)
    }

    // 获取管理员令牌
    getAdminToken(): string | null {
        return getSharedAdminToken()
    }

    // 清除管理员令牌
    clearAdminToken() {
        clearSharedAdminToken()
    }

    // 获取请求头
    private getHeaders(includeAuth: boolean = false): HeadersInit {
        const headers: HeadersInit = {
            'Content-Type': 'application/json',
        }

        if (includeAuth && this.getAdminToken()) {
            headers['Authorization'] = `Bearer ${this.getAdminToken()}`
        }

        return headers
    }

    // 处理 API 响应
    private async handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
        const contentType = response.headers.get('content-type') || ''
        if (!contentType.includes('application/json')) {
            const ray = response.headers.get('cf-ray')
            const reference = ray ? `，请求标识：${ray}` : ''
            const message = response.status >= 500
                ? '服务或网关返回了非 JSON 错误响应，需检查 Cloudflare Functions 日志及代理，不能据此判断密钥错误或接口未部署'
                : '接口返回了非 JSON 响应，请检查请求地址和服务响应'
            return { success: false, error: `HTTP ${response.status}：${message}${reference}` }
        }
        try {
            const data = await response.json() as ApiResponse<T>
            if (!response.ok && !data.error) {
                return { success: false, error: `请求失败：HTTP ${response.status}` }
            }
            return data
        } catch {
            return { success: false, error: `接口返回 ${response.status}，但响应格式无效` }
        }
    }

    // 秘钥掩码显示 - 显示前3个字符和后6个字符
    maskApiKey(key: string): string {
        if (!key || key.length <= 9) {
            return '••••••••'
        }
        const start = key.substring(0, 3)
        const end = key.substring(key.length - 6)
        return `${start}...${end}`
    }

    // 获取所有API密钥
    async getAllApiKeys(): Promise<ApiResponse<ApiKey[]>> {
        try {
            const response = await fetch(`${this.baseUrl}/api/apikeys`, {
                method: 'GET',
                headers: this.getHeaders(true)
            })

            return await this.handleResponse<ApiKey[]>(response)
        } catch (error) {
            console.error('Failed to fetch API keys:', error)
            return {
                success: false,
                error: 'Network error'
            }
        }
    }

    // 获取单个API密钥
    async getApiKey(id: number): Promise<ApiResponse<ApiKey>> {
        try {
            const response = await fetch(`${this.baseUrl}/api/apikeys/${id}`, {
                method: 'GET',
                headers: this.getHeaders(true)
            })

            return await this.handleResponse<ApiKey>(response)
        } catch (error) {
            console.error('Failed to fetch API key:', error)
            return {
                success: false,
                error: 'Network error'
            }
        }
    }

    // 添加新API密钥
    async addApiKey(apiKey: ApiKeyInput): Promise<ApiResponse<ApiKey>> {
        try {
            const response = await fetch(`${this.baseUrl}/api/apikeys`, {
                method: 'POST',
                headers: this.getHeaders(true),
                body: JSON.stringify(apiKey)
            })

            return await this.handleResponse<ApiKey>(response)
        } catch (error) {
            console.error('Failed to add API key:', error)
            return {
                success: false,
                error: 'Network error'
            }
        }
    }

    // 更新API密钥
    async updateApiKey(id: number, apiKey: Partial<ApiKey>): Promise<ApiResponse<ApiKey>> {
        try {
            const response = await fetch(`${this.baseUrl}/api/apikeys/${id}`, {
                method: 'PUT',
                headers: this.getHeaders(true),
                body: JSON.stringify(apiKey)
            })

            return await this.handleResponse<ApiKey>(response)
        } catch (error) {
            console.error('Failed to update API key:', error)
            return {
                success: false,
                error: 'Network error'
            }
        }
    }

    // 删除API密钥
    async deleteApiKey(id: number): Promise<ApiResponse<ApiKey>> {
        try {
            const response = await fetch(`${this.baseUrl}/api/apikeys/${id}`, {
                method: 'DELETE',
                headers: this.getHeaders(true)
            })

            return await this.handleResponse<ApiKey>(response)
        } catch (error) {
            console.error('Failed to delete API key:', error)
            return {
                success: false,
                error: 'Network error'
            }
        }
    }

    // 验证管理员密码
    async verifyAdminPassword(password: string): Promise<boolean> {
        const previousToken = this.getAdminToken()
        const nextToken = password.trim()
        this.setAdminToken(nextToken)

        try {
            const result = await verifyAdminToken(nextToken)
            if (!result.success) {
                if (previousToken && previousToken !== nextToken) this.setAdminToken(previousToken)
                else this.clearAdminToken()
                return false
            }
            return true
        } catch (error) {
            console.error('Failed to verify admin password:', error)
            if (previousToken && previousToken !== nextToken) this.setAdminToken(previousToken)
            else this.clearAdminToken()
            return false
        }
    }

    async refreshBalance(key: ApiKey): Promise<ApiResponse<Pick<ApiKey, 'balance' | 'currency' | 'balanceUpdatedAt'>>> {
        const controller = new AbortController()
        const timer = setTimeout(() => controller.abort(), 15000)
        try {
            const response = await fetch(`${this.baseUrl}/api/apikeys/${key.id}/balance`, {
                method: 'POST',
                headers: this.getHeaders(true),
                signal: controller.signal,
            })
            return await this.handleResponse<Pick<ApiKey, 'balance' | 'currency' | 'balanceUpdatedAt'>>(response)
        } catch {
            return { success: false, error: controller.signal.aborted ? '余额查询超时，原余额已保留' : '网络错误，余额刷新失败' }
        } finally {
            clearTimeout(timer)
        }
    }

    // 检查密钥是否过期
    isExpired(expiryDate: string): boolean {
        const expiry = new Date(expiryDate)
        const now = new Date()
        return expiry < now
    }

    // 获取密钥状态
    getKeyStatus(expiryDate: string): 'active' | 'expiring' | 'expired' {
        if (!expiryDate) return 'active'
        const expiry = new Date(expiryDate)
        const now = new Date()
        const daysUntilExpiry = Math.floor((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

        if (daysUntilExpiry < 0) {
            return 'expired'
        } else if (daysUntilExpiry <= 7) {
            return 'expiring'
        } else {
            return 'active'
        }
    }

    // 格式化余额显示
    formatBalance(balance: number, currency = 'USD'): string {
        return new Intl.NumberFormat('zh-CN', { style: 'currency', currency }).format(balance)
    }
}

// 导出单例实例
export const apiKeyService = new ApiKeyService()
export default apiKeyService
