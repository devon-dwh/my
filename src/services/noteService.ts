import { getAdminToken, getApiBaseUrl } from './adminAuthService'

export interface NoteItem {
  id: number
  title: string
  content: string
  tags: string[]
  pinned: boolean
  isPublic: boolean
  createdAt: string
  updatedAt: string
}

export interface NotePayload {
  title?: string
  content: string
  tags?: string[]
  pinned?: boolean
  isPublic?: boolean
}

export interface NoteApiResponse<T> {
  success: boolean
  data?: T
  isAdmin?: boolean
  error?: string
}

class NoteService {
  private baseUrl = getApiBaseUrl()

  private headers(includeAuth = true): HeadersInit {
    const h: Record<string, string> = { 'Content-Type': 'application/json' }
    if (includeAuth) {
      const token = getAdminToken()
      if (token) h.Authorization = `Bearer ${token}`
    }
    return h
  }

  async list(): Promise<NoteApiResponse<NoteItem[]>> {
    try {
      const res = await fetch(`${this.baseUrl}/api/notes`, {
        headers: this.headers(true),
      })
      const data = await res.json() as NoteApiResponse<NoteItem[]>
      if (!res.ok) return { success: false, error: data.error || '加载失败' }
      return data
    } catch {
      return { success: false, error: '网络错误' }
    }
  }

  async create(payload: NotePayload): Promise<NoteApiResponse<NoteItem>> {
    try {
      const res = await fetch(`${this.baseUrl}/api/notes`, {
        method: 'POST',
        headers: this.headers(true),
        body: JSON.stringify(payload),
      })
      const data = await res.json() as NoteApiResponse<NoteItem>
      if (!res.ok) return { success: false, error: data.error || '发布失败' }
      return data
    } catch {
      return { success: false, error: '网络错误' }
    }
  }

  async update(id: number, payload: Partial<NotePayload>): Promise<NoteApiResponse<NoteItem>> {
    try {
      const res = await fetch(`${this.baseUrl}/api/notes/${id}`, {
        method: 'PUT',
        headers: this.headers(true),
        body: JSON.stringify(payload),
      })
      const data = await res.json() as NoteApiResponse<NoteItem>
      if (!res.ok) return { success: false, error: data.error || '更新失败' }
      return data
    } catch {
      return { success: false, error: '网络错误' }
    }
  }

  async remove(id: number): Promise<NoteApiResponse<NoteItem>> {
    try {
      const res = await fetch(`${this.baseUrl}/api/notes/${id}`, {
        method: 'DELETE',
        headers: this.headers(true),
      })
      const data = await res.json() as NoteApiResponse<NoteItem>
      if (!res.ok) return { success: false, error: data.error || '删除失败' }
      return data
    } catch {
      return { success: false, error: '网络错误' }
    }
  }
}

export const noteService = new NoteService()
