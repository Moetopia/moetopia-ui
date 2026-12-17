import type { MoeGalleryItem, MoeTimelineItem } from '../types'
const scene = (color: string, title: string) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540"><rect width="960" height="540" fill="${color}"/><circle cx="730" cy="140" r="70" fill="#ffffff" opacity=".4"/><path d="M0 440 240 160 480 420 680 240 960 480V540H0" fill="#102e36" opacity=".5"/><text x="48" y="470" fill="white" font-size="36" font-family="sans-serif">${title}</text></svg>`)
export const galleryItems: MoeGalleryItem[] = [
  { src: scene('#356b78', '01 · The observatory'), alt: '山间观测站概念场景', caption: '探索日志 · 山间观测站', width: 960, height: 540 },
  { src: scene('#785572', '02 · The archive'), alt: '档案馆概念场景', caption: '探索日志 · 档案馆', width: 960, height: 540 },
  { src: scene('#986a3f', '03 · The coast'), alt: '海岸概念场景', caption: '探索日志 · 海岸', width: 960, height: 540 },
]
export const timelineItems: MoeTimelineItem[] = [
  { id: 'announced', title: '企划公开', date: '2026 年 3 月', datetime: '2026-03', description: '世界观与角色设定公开。', state: 'complete' },
  { id: 'released', title: '第一卷发行', date: '2026 年 12 月', datetime: '2026-12', description: '纸质与电子版同步发行。', state: 'current' },
  { id: 'next', title: '后续计划', description: '日期待定，不推测尚未公布的发行时间。' },
]
export const synopsis = '在漫长的旅途中，记录者沿着失落的星图寻找各地的故事。每一座城镇都收藏着不同的记忆，每一次相遇都会改变接下来的方向。' .repeat(8)
