import type { MediaStory } from '@/shared/model/interfaces';

export const MEDIA_STORIES: readonly MediaStory[] = [
  {
    id: 'welding',
    title: 'Монтаж и сварка',
    caption: 'Каждый шов — часть будущей надёжности энергоблока',
    duration: '0:08',
    poster: '/media/posters/welding.webp',
    videoMp4: '/media/videos/story-welding.mp4',
    videoWebm: '/media/videos/story-welding.webm',
    source: 'Mixkit',
    featured: true,
  },
  {
    id: 'cranes',
    title: 'Стройка с высоты',
    caption: 'Башенные краны и каркас будущего энергоблока',
    duration: '0:09',
    poster: '/media/posters/cranes.webp',
    videoMp4: '/media/videos/story-cranes.mp4',
    videoWebm: '/media/videos/story-cranes.webm',
    source: 'Mixkit',
  },
  {
    id: 'sunset',
    title: 'Закат на площадке',
    caption: 'Смена заканчивается — стройка продолжается',
    duration: '0:08',
    poster: '/media/posters/sunset.webp',
    videoMp4: '/media/videos/story-sunset.mp4',
    videoWebm: '/media/videos/story-sunset.webm',
    source: 'Mixkit',
  },
];

export const TECH_TICKER_ITEMS: readonly string[] = [
  'ВВЭР-1200',
  'ВВЭР-ТОИ',
  'БН-800',
  'БРЕСТ-ОД-300',
  'ПАТЭС',
  'Замкнутый топливный цикл',
  'Атоммаш',
  'Строительный контроль',
  'Цифровая стройка',
  'Северный морской путь',
];
