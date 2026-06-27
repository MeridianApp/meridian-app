<template>
  <ion-page>
    <ion-content class="ion-padding login-content">
      <div class="login-container">
        <h1 class="login-title">Meridian</h1>
        <p class="login-subtitle">Investment Tracker</p>

        <form @submit.prevent="handleLogin">
          <ion-list inset>
            <ion-item>
              <ion-input
                v-model="username"
                label="Username"
                label-placement="floating"
                type="text"
                autocomplete="username"
                required
                :disabled="loading"
              />
            </ion-item>
            <ion-item>
              <ion-input
                v-model="password"
                label="Password"
                label-placement="floating"
                type="password"
                autocomplete="current-password"
                required
                :disabled="loading"
              />
            </ion-item>
          </ion-list>

          <ion-text v-if="error" color="danger" class="ion-padding-horizontal">
            <p>{{ error }}</p>
          </ion-text>

          <div class="ion-padding">
            <ion-button type="submit" expand="block" :disabled="loading">
              <ion-spinner v-if="loading" slot="start" name="crescent" />
              {{ loading ? 'Signing in…' : 'Sign in' }}
            </ion-button>
          </div>
        </form>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  IonPage, IonContent, IonList, IonItem, IonInput,
  IonButton, IonText, IonSpinner,
} from '@ionic/vue'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()

const username = ref('')
const password = ref('')
const loading = ref(false)
const error = ref<string | null>(null)

async function handleLogin(): Promise<void> {
  error.value = null
  loading.value = true
  try {
    await auth.login(username.value, password.value)
    router.push('/dashboard')
  } catch {
    error.value = 'Invalid username or password.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-content {
  --background: var(--ion-color-light);
}

.login-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 100%;
  max-width: 420px;
  margin: 0 auto;
}

.login-title {
  text-align: center;
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.25rem;
}

.login-subtitle {
  text-align: center;
  color: var(--ion-color-medium);
  margin-bottom: 2rem;
}
</style>
