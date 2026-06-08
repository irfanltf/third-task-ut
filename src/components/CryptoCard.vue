<template>
  <ion-item class="crypto-item" lines="full">
    <!-- Rank -->
    <div class="rank-wrapper" slot="start">
      <span class="rank-label">Rank</span>
      <span class="rank-value">{{ crypto.rank }}</span>
    </div>

    <!-- Name & Symbol -->
    <ion-label class="name-label">
      <p class="coin-name">{{ crypto.name }}</p>
      <h2 class="coin-symbol">{{ crypto.symbol }}</h2>
    </ion-label>

    <!-- Price -->
    <div class="price-wrapper" slot="end">
      <span class="currency-label">USD</span>
      <span class="price-value">{{ formattedPrice }}</span>
    </div>
  </ion-item>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue'
import type { PropType } from 'vue'
import { IonItem, IonLabel } from '@ionic/vue'
import type { Crypto } from '@/types/Crypto'

export default defineComponent({
  name: 'CryptoCard',
  components: {
    IonItem,
    IonLabel
  },
  props: {
    crypto: {
      type: Object as PropType<Crypto>,
      required: true
    }
  },
  setup(props) {
    const formattedPrice = computed(() => {
      const price = parseFloat(props.crypto.price_usd)
      if (isNaN(price)) return '—'
      if (price >= 1) {
        return price.toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        })
      }
      return price.toFixed(6)
    })

    return { formattedPrice }
  }
})
</script>

<style scoped>
.crypto-item {
  --background: #fffde7;
  --border-color: #e0e0e0;
  --padding-top: 10px;
  --padding-bottom: 10px;
  --padding-start: 12px;
  --padding-end: 12px;
  --min-height: 64px;
}

.crypto-item:hover {
  --background: #fff9c4;
}

/* Rank */
.rank-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 44px;
  margin-right: 12px;
}

.rank-label {
  font-size: 10px;
  color: var(--crypto-label-color);
  font-weight: 500;
  line-height: 1;
}

.rank-value {
  font-size: 22px;
  font-weight: 700;
  color: var(--crypto-rank-color);
  line-height: 1.2;
}

/* Name & Symbol */
.name-label {
  flex: 1;
}

.coin-name {
  font-size: 11px !important;
  color: var(--crypto-name-color) !important;
  font-weight: 400 !important;
  margin: 0 0 2px 0 !important;
  line-height: 1.2;
}

.coin-symbol {
  font-size: 22px !important;
  font-weight: 700 !important;
  color: var(--crypto-symbol-color) !important;
  margin: 0 !important;
  line-height: 1.1;
}

/* Price */
.price-wrapper {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  min-width: 90px;
}

.currency-label {
  font-size: 10px;
  color: var(--crypto-label-color);
  font-weight: 500;
  line-height: 1;
}

.price-value {
  font-size: 15px;
  font-weight: 600;
  color: var(--crypto-price-color);
  line-height: 1.3;
  text-align: right;
}
</style>
