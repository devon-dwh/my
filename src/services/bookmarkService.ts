import {
  clearAdminToken as clearSharedAdminToken,
  getAdminToken as getSharedAdminToken,
  getApiBaseUrl,
  setAdminToken as setSharedAdminToken,
  verifyAdminToken,
} from './adminAuthService'

// 书签服务 - 与数据 API 交互
export interface Website {
  id: number
  name: string
  description: string
  url: string
  icon: string
  category: string
  color: string
  createdAt?: string
  updatedAt?: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}

// 留言 API 响应的特殊结构
export interface MessagesApiResponse {
  success: boolean
  data?: {
    messages: Message[]
  }
  error?: string
}

class BookmarkService {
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
    try {
      const data = await response.json()
      return data
    } catch {
      return {
        success: false,
        error: 'Failed to parse response'
      }
    }
  }

  // 获取所有书签
  async getAllBookmarks(): Promise<ApiResponse<Website[]>> {
    try {
      const response = await fetch(`${this.baseUrl}/api/bookmarks`, {
        method: 'GET',
        headers: this.getHeaders()
      })

      return await this.handleResponse<Website[]>(response)
    } catch (error) {
      console.error('Failed to fetch bookmarks:', error)
      return {
        success: false,
        error: 'Network error'
      }
    }
  }

  // 获取单个书签
  async getBookmark(id: number): Promise<ApiResponse<Website>> {
    try {
      const response = await fetch(`${this.baseUrl}/api/bookmarks/${id}`, {
        method: 'GET',
        headers: this.getHeaders()
      })

      return await this.handleResponse<Website>(response)
    } catch (error) {
      console.error('Failed to fetch bookmark:', error)
      return {
        success: false,
        error: 'Network error'
      }
    }
  }

  // 添加新书签
  async addBookmark(bookmark: Omit<Website, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Website>> {
    try {
      const response = await fetch(`${this.baseUrl}/api/bookmarks`, {
        method: 'POST',
        headers: this.getHeaders(true),
        body: JSON.stringify(bookmark)
      })

      return await this.handleResponse<Website>(response)
    } catch (error) {
      console.error('Failed to add bookmark:', error)
      return {
        success: false,
        error: 'Network error'
      }
    }
  }

  // 更新书签
  async updateBookmark(id: number, bookmark: Partial<Website>): Promise<ApiResponse<Website>> {
    try {
      const response = await fetch(`${this.baseUrl}/api/bookmarks/${id}`, {
        method: 'PUT',
        headers: this.getHeaders(true),
        body: JSON.stringify(bookmark)
      })

      return await this.handleResponse<Website>(response)
    } catch (error) {
      console.error('Failed to update bookmark:', error)
      return {
        success: false,
        error: 'Network error'
      }
    }
  }

  // 删除书签
  async deleteBookmark(id: number): Promise<ApiResponse<Website>> {
    try {
      const response = await fetch(`${this.baseUrl}/api/bookmarks/${id}`, {
        method: 'DELETE',
        headers: this.getHeaders(true)
      })

      return await this.handleResponse<Website>(response)
    } catch (error) {
      console.error('Failed to delete bookmark:', error)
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

    const result = await verifyAdminToken(nextToken)
    if (!result.success) {
      if (previousToken && previousToken !== nextToken) this.setAdminToken(previousToken)
      else this.clearAdminToken()
      return false
    }
    return true
  }
}

// 留言接口定义
export interface Message {
  id: string
  name: string
  content: string
  createdAt: string
}

export interface MessageInput {
  name: string
  content: string
  turnstileToken?: string
}

// 留言服务类
class MessageService {
  private baseUrl: string

  constructor() {
    // 使用空字符串作为baseUrl，这样API调用会使用相对路径
    this.baseUrl = ''
  }

  // 获取请求头
  private getHeaders(): HeadersInit {
    return {
      'Content-Type': 'application/json',
    }
  }

  // 处理 API 响应
  private async handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
    try {
      const data = await response.json()
      return data
    } catch {
      return {
        success: false,
        error: 'Failed to parse response'
      }
    }
  }

  // 获取所有留言
  async getAllMessages(): Promise<MessagesApiResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/api/messages`, {
        method: 'GET',
        headers: this.getHeaders()
      })

      return await this.handleResponse<{ messages: Message[] }>(response)
    } catch (error) {
      console.error('Failed to fetch messages:', error)
      return {
        success: false,
        error: 'Network error'
      }
    }
  }

  // 添加新留言
  async addMessage(message: MessageInput): Promise<ApiResponse<Message>> {
    try {
      const response = await fetch(`${this.baseUrl}/api/messages`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(message)
      })

      return await this.handleResponse<Message>(response)
    } catch (error) {
      console.error('Failed to add message:', error)
      return {
        success: false,
        error: 'Network error'
      }
    }
  }
}

// 导出单例实例
export const bookmarkService = new BookmarkService()
export const messageService = new MessageService()
