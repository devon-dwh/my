import {
  clearAdminToken as clearSharedAdminToken,
  getAdminToken as getSharedAdminToken,
  setAdminToken as setSharedAdminToken,
  verifyAdminToken,
} from './adminAuthService'

class TutorialService {
  setTutorialToken(token: string) {
    setSharedAdminToken(token)
  }

  getTutorialToken(): string | null {
    return getSharedAdminToken()
  }

  clearTutorialToken() {
    clearSharedAdminToken()
  }

  async verifyTutorialPassword(password: string): Promise<boolean> {
    const previousToken = this.getTutorialToken()
    const nextToken = password.trim()
    this.setTutorialToken(nextToken)

    const result = await verifyAdminToken(nextToken)
    if (!result.success) {
      if (previousToken && previousToken !== nextToken) this.setTutorialToken(previousToken)
      else this.clearTutorialToken()
      return false
    }
    return true
  }

  async isAuthenticated(): Promise<boolean> {
    const token = this.getTutorialToken()
    if (!token) return false
    return this.verifyTutorialPassword(token)
  }
}

export const tutorialService = new TutorialService()
