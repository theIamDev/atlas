class SecureSessionStorage {
  private payload: Record<string, any>

  constructor() {
    this.payload = {}
  }

  setSessionStorage(key: string, value: any): void {
    this.payload[key] = value
    sessionStorage.setItem("securePayload", JSON.stringify(this.payload))
  }

  getSessionStorage<T>(key: string): T | null {
    const storedData = sessionStorage.getItem("securePayload")
    if (!storedData) return null

    try {
      const parsedData: Record<string, any> = JSON.parse(storedData)
      return parsedData[key] || null
    } catch (error) {
      console.error("Error parsing session storage:", error)
      return null
    }
  }

  deleteSessionStorage(key: string): void {
    const storedData = sessionStorage.getItem("securePayload")
    if (!storedData) return

    try {
      const parsedData: Record<string, any> = JSON.parse(storedData)
      delete parsedData[key]
      sessionStorage.setItem("securePayload", JSON.stringify(parsedData))
    } catch (error) {
      console.error("Error deleting session storage key:", error)
    }
  }
}

export default new SecureSessionStorage()
