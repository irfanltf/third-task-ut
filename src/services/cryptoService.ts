// src/services/cryptoService.ts

import type { ApiResponse } from '@/types/Crypto'

const BASE_URL = 'https://api.coinlore.net/api'

export const cryptoService = {
  async getTickers(): Promise<ApiResponse> {
    const response = await fetch(`${BASE_URL}/tickers/`)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    const data: ApiResponse = await response.json()
    return data
  }
}
