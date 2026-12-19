<template>
  <div class="map-stage" :class="[`map-stage--${mode}`, { 'map-stage--metro': mode === 'metro' }]">
    <div class="map-stage__top">
      <ul class="map-stage__legend" aria-label="Линии схемы">
        <li
          v-for="line in legend"
          :key="line.status"
          class="map-stage__legend-item"
          :class="{ 'map-stage__legend-item--active': selectedStatus === line.status }"
        >
          <span class="map-stage__legend-badge" :style="{ '--line-color': line.color }">
            {{ line.number }}
          </span>
          <span class="map-stage__legend-label">{{ line.plural }}</span>
          <span class="map-stage__legend-count">{{ line.count }}</span>
        </li>
      </ul>
      <span class="map-stage__caption">Схема · не в масштабе</span>
    </div>

    <div class="map-stage__canvas">
      <svg
        class="map-stage__svg"
        viewBox="0 0 1000 700"
        fill="none"
        role="img"
        :aria-label="svgLabel"
      >
        <template v-if="mode === 'atom'">
          <circle
            v-for="ring in backgroundRings"
            :key="ring.r"
            :cx="ATOM_CENTER.x"
            :cy="ATOM_CENTER.y"
            :r="ring.r"
            stroke="var(--color-white-08)"
            :stroke-dasharray="ring.dash"
          />
          <g v-for="orbit in orbits" :key="orbit.status" class="map-stage__orbit-group">
            <ellipse
              :cx="ATOM_CENTER.x"
              :cy="ATOM_CENTER.y"
              :rx="orbit.rx"
              :ry="orbit.ry"
              fill="none"
              :stroke="orbit.color"
              :stroke-width="selectedStatus === orbit.status ? 2.4 : 1.4"
              :stroke-opacity="selectedStatus === orbit.status ? 0.95 : 0.42"
              :stroke-dasharray="orbit.status === 'preparation' ? '5 9' : undefined"
              :class="{ 'map-stage__orbit--active': selectedStatus === orbit.status }"
            />
            <circle
              class="map-stage__electron"
              r="5.5"
              :fill="orbit.color"
              :opacity="selectedStatus === orbit.status ? 1 : 0.55"
            >
              <animateMotion
                :dur="orbit.duration"
                :begin="orbit.begin"
                repeatCount="indefinite"
                rotate="auto"
              >
                <mpath :href="`#${orbit.pathId}`" />
              </animateMotion>
            </circle>
            <path :id="orbit.pathId" :d="orbit.motionPath" fill="none" stroke="none" />
          </g>
        </template>

        <template v-else>
          <g v-for="line in metroLines" :key="line.status">
            <path
              :d="line.d"
              fill="none"
              :stroke="line.color"
              stroke-width="20"
              stroke-linecap="round"
              stroke-linejoin="round"
              :opacity="selectedStatus === line.status ? 0.22 : 0.08"
            />
            <path
              :d="line.d"
              fill="none"
              :stroke="line.color"
              :stroke-width="selectedStatus === line.status ? 9 : 7"
              stroke-linecap="round"
              stroke-linejoin="round"
              :opacity="selectedStatus === line.status ? 1 : 0.62"
            />
            <path
              :d="line.d"
              fill="none"
              stroke="var(--color-white)"
              stroke-width="2"
              stroke-linecap="round"
              stroke-dasharray="1 13"
              opacity="0.32"
            />
            <g :transform="`translate(${line.badge.x} ${line.badge.y})`">
              <circle r="16" fill="var(--color-bg-elevated)" :stroke="line.color" stroke-width="2.5" />
              <text
                y="4.5"
                text-anchor="middle"
                font-size="13"
                font-weight="700"
                fill="var(--color-text-primary)"
              >{{ line.badge.label }}</text>
            </g>
          </g>
        </template>
      </svg>

      <div v-if="mode === 'atom'" class="map-stage__core" aria-hidden="true">
        <span class="map-stage__core-glow" />
        <span class="map-stage__core-value">{{ formatPowerGw(stats.capacityMw) }}</span>
        <span class="map-stage__core-label">портфель мощности</span>
      </div>

      <button
        v-for="station in stations"
        :key="station.project.id"
        type="button"
        class="map-stage__station"
        :class="[
          `map-stage__station--${mode}`,
          `map-stage__station--label-${station.point.labelPosition}`,
          {
            'map-stage__station--active': selectedId === station.project.id,
          },
        ]"
        :style="stationStyle(station)"
        :aria-pressed="selectedId === station.project.id"
        :aria-label="`${station.project.name} — ${station.meta.label}`"
        @click="emit('select', station.project.id)"
      >
        <span class="map-stage__dot" aria-hidden="true">
          <span class="map-stage__dot-core" />
        </span>
        <span class="map-stage__label">{{ station.project.shortName }}</span>
      </button>
    </div>

    <div class="map-stage__pills" role="group" aria-label="Выбор проекта">
      <button
        v-for="station in stations"
        :key="station.project.id"
        type="button"
        class="map-stage__pill"
        :class="{ 'map-stage__pill--active': selectedId === station.project.id }"
        :style="{ '--station-color': station.meta.color }"
        :aria-pressed="selectedId === station.project.id"
        @click="emit('select', station.project.id)"
      >
        <span class="map-stage__pill-dot" aria-hidden="true" />
        {{ station.project.shortName }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue';
import {
  ATOM_CENTER,
  ATOM_ORBITS,
  getAtomStationPoint,
  getPortfolioStats,
  getProjectById,
  getStatusBreakdown,
  METRO_HEIGHT,
  METRO_LINES,
  METRO_LINE_BADGES,
  METRO_WIDTH,
  PROJECT_STATUS_META,
  PROJECT_STATUS_ORDER,
  PROJECTS,
} from '@/entities/project';
import type {
  MapPoint,
  MetroPoint,
  Project,
  ProjectStatus,
  ProjectStatusMeta,
} from '@/entities/project';
import { formatPowerGw } from '@/shared/lib/format/formatNumber';
import type { MapMode } from '@/shared/model/types';

interface Props {
  mode: MapMode
  selectedId: string
}

interface Emits {
  select: [id: string]
}

interface Station {
  project: Project
  meta: ProjectStatusMeta
  point: MapPoint
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const stats = getPortfolioStats();

const STROKE_COLORS: Record<ProjectStatus, string> = {
  operating: 'var(--color-mint)',
  construction: 'var(--color-accent)',
  preparation: 'var(--color-amber)',
};

const DURATIONS: Record<ProjectStatus, string> = {
  operating: '15s',
  construction: '21s',
  preparation: '27s',
};

const backgroundRings = [
  { r: 248, dash: '2 9' },
  { r: 318, dash: undefined },
  { r: 338, dash: '1 12' },
];

const breakdown = getStatusBreakdown();

const selectedProject = computed<Project | undefined>(() => getProjectById(props.selectedId));
const selectedStatus = computed<ProjectStatus>(() => selectedProject.value?.status ?? 'operating');

const legend = computed(() => breakdown.map((item, index) => ({
  status: item.status,
  plural: PROJECT_STATUS_META[item.status].plural,
  count: item.projectCount,
  number: index + 1,
  color: STROKE_COLORS[item.status],
})));

const svgLabel = computed<string>(() => (
  props.mode === 'atom'
    ? 'Орбитальная схема проектов: действующие, строящиеся и готовящиеся станции на трёх орбитах'
    : 'Метро-схема проектов: три линии по статусам строительства'
));

function ellipsePath(rx: number, ry: number): string {
  const { x, y } = ATOM_CENTER;

  return `M ${x - rx} ${y} A ${rx} ${ry} 0 1 1 ${x + rx} ${y} A ${rx} ${ry} 0 1 1 ${x - rx} ${y}`;
}

const orbits = computed(() => PROJECT_STATUS_ORDER.map((status, index) => {
  const orbit = ATOM_ORBITS[status];

  return {
    status,
    rx: orbit.rx,
    ry: orbit.ry,
    color: STROKE_COLORS[status],
    motionPath: ellipsePath(orbit.rx, orbit.ry),
    pathId: `map-orbit-${status}`,
    duration: DURATIONS[status],
    begin: `${index * -4}s`,
  };
}));

const metroLines = computed(() => PROJECT_STATUS_ORDER.map((status) => ({
  status,
  d: METRO_LINES[status],
  color: STROKE_COLORS[status],
  badge: METRO_LINE_BADGES[status],
})));

const stations = computed<Station[]>(() => PROJECTS.map((project) => {
  const meta = PROJECT_STATUS_META[project.status];
  const point: MetroPoint | MapPoint = props.mode === 'atom'
    ? getAtomStationPoint(project)
    : project.metro;

  return { project, meta, point };
}));

function stationStyle(station: Station): CSSProperties {
  return {
    left: `${(station.point.x / METRO_WIDTH) * 100}%`,
    top: `${(station.point.y / METRO_HEIGHT) * 100}%`,
    '--station-color': station.meta.color,
    '--line-color': STROKE_COLORS[station.project.status],
  };
}
</script>

<style scoped lang="scss">
.map-stage {
  @include glass-panel($radius-xl);
  @include flex-col(stretch, flex-start, 0);

  position: relative;
  padding: 18px 20px 14px;
  overflow: hidden;
  background: $gradient-panel;
}

.map-stage__top {
  @include flex-between(center, $spacing-md);

  position: relative;
  z-index: 4;
  flex-wrap: wrap;
}

.map-stage__legend {
  @include flex-row(center, flex-start, 8px);

  flex-wrap: wrap;
}

.map-stage__legend-item {
  @include inline-flex(row, flex-start, center, nowrap, 7px);

  padding: 6px 11px 6px 7px;
  font-size: $font-size-xs;
  line-height: 1.2;
  color: $color-text-muted;
  background: $color-white-04;
  border: 1px solid $color-border;
  border-radius: $radius-pill;
  transition:
    border-color $duration-base $ease-standard,
    color $duration-base $ease-standard,
    background-color $duration-base $ease-standard;
}

.map-stage__legend-item--active {
  color: $color-text-primary;
  background: $color-white-08;
  border-color: $color-border-strong;
}

.map-stage__legend-badge {
  @include flex-center(row, 0);

  width: 20px;
  height: 20px;
  font-size: 0.625rem;
  font-weight: $font-weight-bold;
  color: $color-bg-deep;
  background: var(--line-color);
  border-radius: $radius-round;
}

.map-stage__legend-label {
  font-weight: $font-weight-medium;
}

.map-stage__legend-count {
  font-weight: $font-weight-bold;
  color: $color-text-primary;
}

.map-stage__caption {
  font-size: $font-size-2xs;
  letter-spacing: 0.06em;
  color: $color-text-soft;
  text-transform: uppercase;
  white-space: nowrap;
}

.map-stage__canvas {
  position: relative;
  width: 100%;
  aspect-ratio: 1000 / 700;
  margin-top: 12px;
  border-radius: $radius-lg;
  background:
    radial-gradient(58% 58% at 50% 52%, $color-accent-12 0%, transparent 70%),
    radial-gradient(40% 40% at 50% 52%, $color-blue-16 0%, transparent 72%);
}

.map-stage--metro .map-stage__canvas {
  background:
    linear-gradient($color-white-04 1px, transparent 1px) 0 0 / 100% 48px,
    linear-gradient(90deg, $color-white-04 1px, transparent 1px) 0 0 / 48px 100%,
    radial-gradient(68% 68% at 50% 50%, $color-accent-08 0%, transparent 72%);
  mask-image: none;
}

.map-stage__svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.map-stage__orbit--active {
  filter: drop-shadow(0 0 10px $color-accent-32);
}

.map-stage__orbit-group path {
  pointer-events: none;
}

.map-stage__core {
  @include flex-col(center, center, 2px);
  @include absolute-center;

  z-index: 1;
  width: 148px;
  height: 148px;
  text-align: center;
  pointer-events: none;

  &::before {
    content: '';
    position: absolute;
    inset: 12px;
    background: radial-gradient(circle at 50% 42%, $color-navy-bright 0%, $color-navy 56%, $color-bg-elevated 100%);
    border: 1px solid $color-border-accent;
    border-radius: $radius-round;
    box-shadow: 0 0 44px $color-accent-24, inset 0 0 28px $color-accent-24;
  }
}

.map-stage__core-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle, $color-accent-24 0%, transparent 66%);
  border-radius: $radius-round;
  animation: map-core-pulse 4.6s ease-in-out infinite;
}

.map-stage__core-value {
  @include gradient-text;

  position: relative;
  z-index: 1;
  font-size: 1.35rem;
  font-weight: $font-weight-bold;
  line-height: 1.05;
}

.map-stage__core-label {
  position: relative;
  z-index: 1;
  max-width: 92px;
  font-size: 0.625rem;
  font-weight: $font-weight-medium;
  line-height: 1.25;
  letter-spacing: 0.05em;
  color: $color-text-muted;
  text-transform: uppercase;
}

// --- Станции ---

.map-stage__station {
  @include flex-center(row, 0);

  position: absolute;
  z-index: 2;
  width: 44px;
  height: 44px;
  color: $color-text-primary;
  border-radius: $radius-round;
  transform: translate(-50%, -50%);

  &:focus-visible {
    @include focus-ring;
  }

  @include hover-only {
    &:hover {
      z-index: 5;

      .map-stage__dot {
        border-color: var(--station-color);
        box-shadow: 0 0 0 5px $color-white-08, 0 0 24px var(--station-color);
        transform: scale(1.12);
      }

      .map-stage__label {
        color: $color-text-primary;
        background: $color-glass-strong;
        border-color: $color-border-strong;
      }
    }
  }
}

.map-stage__station--active {
  z-index: 6;

  .map-stage__dot {
    border-color: var(--station-color);
    background: var(--station-color);
    box-shadow: 0 0 0 5px $color-white-08, 0 0 26px var(--station-color);
    transform: scale(1.16);
  }

  .map-stage__dot-core {
    background: $color-bg-deep;
  }

  .map-stage__label {
    color: $color-bg-deep;
    background: var(--station-color);
    border-color: transparent;
  }
}

.map-stage__dot {
  @include flex-center(row, 0);
  @include transition((transform, box-shadow, background-color, border-color), $duration-base, $ease-standard);

  position: relative;
  width: 20px;
  height: 20px;
  background: $color-bg-elevated;
  border: 2px solid var(--station-color);
  border-radius: $radius-round;
  box-shadow: 0 0 0 4px $color-bg-deep-60, 0 0 16px var(--station-color);
}

.map-stage__dot-core {
  width: 6px;
  height: 6px;
  background: var(--station-color);
  border-radius: $radius-round;
  transition: background-color $duration-base $ease-standard;
}

.map-stage--metro .map-stage__dot {
  width: 22px;
  height: 22px;
  background: var(--color-bg-elevated);
  border: 4px solid var(--station-color);
  box-shadow: 0 0 0 4px $color-bg-deep-60;
}

.map-stage--metro .map-stage__dot-core {
  display: none;
}

.map-stage__label {
  position: absolute;
  z-index: 3;
  padding: 4px 8px;
  font-size: 0.75rem;
  font-weight: $font-weight-medium;
  line-height: 1.2;
  color: $color-text;
  white-space: nowrap;
  background: $color-glass;
  border: 1px solid transparent;
  border-radius: $radius-xs;
  backdrop-filter: blur(8px);
  transition:
    color $duration-base $ease-standard,
    background-color $duration-base $ease-standard,
    border-color $duration-base $ease-standard;
  pointer-events: none;
}

.map-stage__station--label-right .map-stage__label {
  left: 38px;
  top: 50%;
  transform: translateY(-50%);
}

.map-stage__station--label-left .map-stage__label {
  right: 38px;
  top: 50%;
  transform: translateY(-50%);
}

.map-stage__station--label-top .map-stage__label {
  bottom: 38px;
  left: 50%;
  transform: translateX(-50%);
}

.map-stage__station--label-bottom .map-stage__label {
  top: 38px;
  left: 50%;
  transform: translateX(-50%);
}

// --- Мобильный список станций ---

.map-stage__pills {
  display: none;
}

@keyframes map-core-pulse {
  0%,
  100% {
    opacity: 0.65;
    transform: scale(0.94);
  }

  50% {
    opacity: 1;
    transform: scale(1.06);
  }
}

@include media-max-md {
  .map-stage {
    padding: 14px 12px 12px;
  }

  .map-stage__caption {
    display: none;
  }

  .map-stage__core {
    width: 104px;
    height: 104px;

    &::before {
      inset: 8px;
    }
  }

  .map-stage__core-value {
    font-size: 0.95rem;
  }

  .map-stage__core-label {
    display: none;
  }

  .map-stage__label {
    display: none;
    font-size: 0.6875rem;
  }

  .map-stage__station--active .map-stage__label {
    display: block;
  }

  .map-stage__dot {
    width: 16px;
    height: 16px;
    box-shadow: 0 0 0 3px $color-bg-deep-60, 0 0 12px var(--station-color);
  }

  .map-stage--metro .map-stage__dot {
    width: 18px;
    height: 18px;
    border-width: 3px;
  }

  .map-stage__station--label-right .map-stage__label,
  .map-stage__station--label-left .map-stage__label {
    inset: auto auto 38px 50%;
    transform: translateX(-50%);
  }

  .map-stage__pills {
    @include flex-row(center, flex-start, 8px);

    width: 100%;
    padding: 12px 2px 4px;
    margin-top: 4px;
    overflow-x: auto;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;

    &::-webkit-scrollbar {
      display: none;
    }
  }
}

.map-stage__pill {
  @include inline-flex(row, flex-start, center, nowrap, 7px);
  @include touch-target(38px);
  @include transition((background-color, border-color, color), $duration-fast, $ease-standard);

  flex: none;
  padding: 0 13px;
  font-size: $font-size-xs;
  font-weight: $font-weight-medium;
  color: $color-text-muted;
  white-space: nowrap;
  background: $color-white-04;
  border: 1px solid $color-border;
  border-radius: $radius-pill;

  &:focus-visible {
    @include focus-ring;
  }
}

.map-stage__pill--active {
  color: $color-text-primary;
  background: $color-white-10;
  border-color: var(--station-color);
}

.map-stage__pill-dot {
  flex: none;
  width: 7px;
  height: 7px;
  background: var(--station-color);
  border-radius: $radius-round;
}

@include motion-reduce {
  .map-stage__electron {
    display: none;
  }

  .map-stage__core-glow {
    animation: none;
  }
}
</style>
