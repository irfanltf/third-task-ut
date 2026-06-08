<template>
  <ion-page>
    <!-- Header -->
    <ion-header :translucent="true">
      <ion-toolbar color="secondary">
        <ion-title>Crypto Tracker</ion-title>
      </ion-toolbar>
    </ion-header>

    <!-- Content -->
    <ion-content :fullscreen="true">

      <!-- Refresh Button Area -->
      <div class="refresh-area">
        <ion-button
          color="primary"
          size="default"
          :disabled="loading"
          @click="fetchData"
        >
          <ion-icon slot="start" :icon="refreshOutline" />
          {{ loading ? 'Loading...' : 'Refresh' }}
        </ion-button>
      </div>

      <!-- Error State -->
      <div v-if="error" class="error-container">
        <ion-icon :icon="alertCircleOutline" color="danger" class="error-icon" />
        <p class="error-text">{{ error }}</p>
        <ion-button fill="outline" color="danger" size="small" @click="fetchData">
          Coba Lagi
        </ion-button>
      </div>

      <!-- Skeleton Loading -->
      <ion-list v-else-if="loading && cryptoList.length === 0">
        <ion-item v-for="i in 8" :key="i" lines="full" style="--background: #fffde7;">
          <div slot="start" style="min-width:44px; margin-right:12px;">
            <ion-skeleton-text :animated="true" style="width:36px; height:36px; border-radius:4px;" />
          </div>
          <ion-label>
            <ion-skeleton-text :animated="true" style="width:60%; height:12px;" />
            <ion-skeleton-text :animated="true" style="width:40%; height:22px; margin-top:4px;" />
          </ion-label>
          <div slot="end" style="min-width:80px;">
            <ion-skeleton-text :animated="true" style="width:70px; height:28px; border-radius:4px;" />
          </div>
        </ion-item>
      </ion-list>

      <!-- Crypto List -->
      <ion-list v-else lines="full">
        <CryptoCard
          v-for="coin in cryptoList"
          :key="coin.id"
          :crypto="coin"
        />
      </ion-list>

    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue'
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonButton,
  IonIcon,
  IonSkeletonText
} from '@ionic/vue'
import { refreshOutline, alertCircleOutline } from 'ionicons/icons'
import CryptoCard from '@/components/CryptoCard.vue'
import { cryptoService } from '@/services/cryptoService'
import type { Crypto } from '@/types/Crypto'

export default defineComponent({
  name: 'HomePage',
  components: {
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonButton,
    IonIcon,
    IonSkeletonText,
    CryptoCard
  },
  setup() {
    const cryptoList = ref<Crypto[]>([])
    const loading = ref<boolean>(false)
    const error = ref<string | null>(null)

    const fetchData = async () => {
      loading.value = true
      error.value = null
      try {
        const response = await cryptoService.getTickers()
        cryptoList.value = response.data
      } catch (err) {
        error.value = 'Gagal mengambil data. Periksa koneksi internet Anda.'
        console.error('Error fetching crypto data:', err)
      } finally {
        loading.value = false
      }
    }

    onMounted(() => {
      fetchData()
    })

    return {
      cryptoList,
      loading,
      error,
      fetchData,
      refreshOutline,
      alertCircleOutline
    }
  }
})
</script>

<style scoped>
ion-toolbar {
  --background: linear-gradient(135deg, #78909c, #546e7a);
}

.refresh-area {
  display: flex;
  justify-content: center;
  padding: 12px 16px;
  background: #eceff1;
  border-bottom: 1px solid #cfd8dc;
}

ion-list {
  background: transparent;
  padding: 0;
}

/* Error */
.error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  gap: 12px;
}

.error-icon {
  font-size: 48px;
}

.error-text {
  color: #c62828;
  font-size: 14px;
  text-align: center;
  margin: 0;
}
</style>
