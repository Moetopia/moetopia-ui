<script setup lang="ts">
import Image from './Image.vue'
withDefaults(defineProps<{
  title: string
  subtitle?: string
  href?: string
  coverSrc: string
  coverAlt: string
  badge?: string
  tag?: string
  dateLabel?: string
  weekdayLabel?: string
  rating?: string
  meta?: string
  timeAgo?: string
  views?: string
  likes?: string
  featured?: boolean
  blurred?: boolean
  revealLabel?: string
  favoriteLabel?: string
  showFavorite?: boolean
  variant?: 'framed' | 'borderless'
}>(), {
  variant: 'framed',
  revealLabel: '点击显示封面',
  favoriteLabel: '收藏',
})
const favorited = defineModel<boolean>('favorited', { default: false })
const emit = defineEmits<{ navigate: [event: MouseEvent]; reveal: [] }>()
function toggleFavorite() { favorited.value = !favorited.value }
</script>
<template>
  <article class="moe-poster-card" :data-variant="variant" :data-featured="featured || undefined">
    <div v-if="dateLabel" class="moe-poster-date">{{ dateLabel }}<span v-if="weekdayLabel">{{ weekdayLabel }}</span></div>
    <div class="moe-poster-media">
      <Image :src="coverSrc" :alt="coverAlt" :blurred="blurred" :reveal-label="revealLabel" @reveal="emit('reveal')" />
      <div v-if="badge || tag || $slots['top-left']" class="moe-poster-tl">
        <slot name="top-left">
          <span v-if="badge" class="moe-poster-badge">{{ badge }}</span>
          <span v-if="tag" class="moe-poster-tag">{{ tag }}</span>
        </slot>
      </div>
      <slot name="top-right">
        <button v-if="showFavorite" type="button" class="moe-poster-fav moe-focus" :aria-label="`${favoriteLabel} ${title}`" :aria-pressed="favorited" @click.stop="toggleFavorite">{{ favorited ? '♥' : '♡' }}</button>
      </slot>
      <div v-if="views || likes || $slots['bottom-right']" class="moe-poster-bottom">
        <span class="moe-poster-stats"><template v-if="views">浏览 {{ views }}</template><template v-if="views && likes"> · </template><template v-if="likes">赞 {{ likes }}</template></span>
        <slot name="bottom-right" />
      </div>
    </div>
    <div class="moe-poster-body">
      <a v-if="href" :href="href" class="moe-poster-link moe-focus" @click="emit('navigate', $event)">
        <h3 class="moe-poster-title">{{ title }}</h3>
      </a>
      <h3 v-else class="moe-poster-title">{{ title }}</h3>
      <div v-if="subtitle" class="moe-poster-sub">{{ subtitle }}</div>
      <div v-if="rating || meta || timeAgo" class="moe-poster-meta">
        <span class="moe-poster-meta-left">
          <span v-if="rating" class="moe-poster-rating">★ {{ rating }}</span>
          <span v-if="meta" class="moe-poster-accent">{{ meta }}</span>
        </span>
        <span v-if="timeAgo">{{ timeAgo }}</span>
      </div>
      <slot name="footer" />
    </div>
  </article>
</template>
