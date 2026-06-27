import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import api from '../services/api'

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('jwt_token'))
  const refreshToken = ref<string | null>(localStorage.getItem('jwt_refresh_token'))

  const isAuthenticated = computed(() => !!token.value)

  /**
   * Authenticates the user and stores the JWT pair.
   * @throws Error with a user-facing message on failure
   */
  async function login(username: string, password: string): Promise<void> {
    const response = await api.post<{ token: string; refresh_token: string }>(
      '/api/auth/login',
      { username, password },
    )
    token.value = response.data.token
    refreshToken.value = response.data.refresh_token
    localStorage.setItem('jwt_token', token.value)
    localStorage.setItem('jwt_refresh_token', refreshToken.value)
  }

  function logout(): void {
    token.value = null
    refreshToken.value = null
    localStorage.removeItem('jwt_token')
    localStorage.removeItem('jwt_refresh_token')

    const router = useRouter()
    router.push('/login')
  }

  return { token, refreshToken, isAuthenticated, login, logout }
})
