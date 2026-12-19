<template>
  <div class="atom-scene" aria-hidden="true">
    <svg class="atom-scene__svg" viewBox="0 0 720 720" fill="none">
      <defs>
        <linearGradient id="atom-orbit-a" x1="80" y1="120" x2="640" y2="600" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="var(--color-accent-strong)" stop-opacity="0.95" />
          <stop offset="0.5" stop-color="var(--color-accent)" stop-opacity="0.55" />
          <stop offset="1" stop-color="var(--color-mint)" stop-opacity="0.8" />
        </linearGradient>
        <linearGradient id="atom-orbit-b" x1="120" y1="620" x2="600" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="var(--color-violet)" stop-opacity="0.7" />
          <stop offset="0.55" stop-color="var(--color-accent-strong)" stop-opacity="0.8" />
          <stop offset="1" stop-color="var(--color-amber)" stop-opacity="0.65" />
        </linearGradient>
        <radialGradient id="atom-core" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(360 360) rotate(90) scale(72)">
          <stop offset="0" stop-color="var(--color-white)" />
          <stop offset="0.28" stop-color="var(--color-accent-soft)" />
          <stop offset="0.62" stop-color="var(--color-accent)" />
          <stop offset="1" stop-color="var(--color-navy)" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="atom-halo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(360 360) rotate(90) scale(280)">
          <stop offset="0" stop-color="var(--color-accent)" stop-opacity="0.34" />
          <stop offset="0.55" stop-color="var(--color-blue)" stop-opacity="0.1" />
          <stop offset="1" stop-color="var(--color-blue)" stop-opacity="0" />
        </radialGradient>
        <filter id="atom-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <path id="atom-orbit-path" d="M 56 360 A 304 116 0 1 1 664 360 A 304 116 0 1 1 56 360" />
      </defs>

      <circle cx="360" cy="360" r="286" fill="url(#atom-halo)" />
      <circle cx="360" cy="360" r="332" stroke="var(--color-white-12)" stroke-dasharray="2 10" />
      <circle cx="360" cy="360" r="238" stroke="var(--color-white-08)" />
      <circle cx="360" cy="360" r="148" stroke="var(--color-accent-16)" stroke-dasharray="1 8" />

      <g class="atom-scene__orbit atom-scene__orbit--one" transform="rotate(-28 360 360)">
        <use href="#atom-orbit-path" stroke="url(#atom-orbit-a)" stroke-width="1.8" />
        <circle class="atom-scene__electron" r="8" fill="var(--color-accent-strong)" filter="url(#atom-glow)">
          <animateMotion dur="13s" repeatCount="indefinite" rotate="auto">
            <mpath href="#atom-orbit-path" />
          </animateMotion>
        </circle>
        <circle class="atom-scene__electron" r="3.5" fill="var(--color-white)">
          <animateMotion dur="13s" repeatCount="indefinite" rotate="auto">
            <mpath href="#atom-orbit-path" />
          </animateMotion>
        </circle>
      </g>

      <g class="atom-scene__orbit atom-scene__orbit--two" transform="rotate(34 360 360)">
        <use href="#atom-orbit-path" stroke="url(#atom-orbit-b)" stroke-width="1.5" stroke-opacity="0.85" />
        <circle class="atom-scene__electron" r="7" fill="var(--color-mint)" filter="url(#atom-glow)">
          <animateMotion dur="18s" begin="-6s" repeatCount="indefinite" rotate="auto">
            <mpath href="#atom-orbit-path" />
          </animateMotion>
        </circle>
        <circle class="atom-scene__electron" r="3" fill="var(--color-white)">
          <animateMotion dur="18s" begin="-6s" repeatCount="indefinite" rotate="auto">
            <mpath href="#atom-orbit-path" />
          </animateMotion>
        </circle>
      </g>

      <g class="atom-scene__orbit atom-scene__orbit--three" transform="rotate(92 360 360)">
        <use href="#atom-orbit-path" stroke="url(#atom-orbit-a)" stroke-width="1.4" stroke-opacity="0.7" />
        <circle class="atom-scene__electron" r="6" fill="var(--color-amber)" filter="url(#atom-glow)">
          <animateMotion dur="22s" begin="-11s" repeatCount="indefinite" rotate="auto">
            <mpath href="#atom-orbit-path" />
          </animateMotion>
        </circle>
        <circle class="atom-scene__electron" r="2.6" fill="var(--color-white)">
          <animateMotion dur="22s" begin="-11s" repeatCount="indefinite" rotate="auto">
            <mpath href="#atom-orbit-path" />
          </animateMotion>
        </circle>
      </g>

      <circle cx="360" cy="360" r="96" fill="url(#atom-core)" />
      <circle cx="360" cy="360" r="56" fill="url(#atom-core)">
        <animate attributeName="r" values="54;62;54" dur="6s" repeatCount="indefinite" />
      </circle>
      <circle cx="360" cy="360" r="18" fill="var(--color-white)" opacity="0.92" filter="url(#atom-glow)" />
      <circle cx="360" cy="360" r="10" fill="var(--color-white)" />
      <circle cx="360" cy="360" r="42" stroke="var(--color-white-40)" stroke-width="1" />
    </svg>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped lang="scss">
.atom-scene {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  animation: atom-float 12s ease-in-out infinite;
  pointer-events: none;
}

.atom-scene__svg {
  width: 100%;
  height: 100%;
  overflow: visible;
  filter: drop-shadow(0 0 46px $color-accent-24);
}

.atom-scene__orbit--one {
  transform-origin: 360px 360px;
  animation: orbit-tilt 18s ease-in-out infinite;
}

.atom-scene__orbit--two {
  transform-origin: 360px 360px;
  animation: orbit-tilt-reverse 22s ease-in-out infinite;
}

.atom-scene__orbit--three {
  transform-origin: 360px 360px;
  animation: orbit-pulse 9s ease-in-out infinite;
}

@keyframes atom-float {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }

  50% {
    transform: translateY(-14px) rotate(2deg);
  }
}

@keyframes orbit-tilt {
  0%,
  100% {
    transform: rotate(-28deg);
  }

  50% {
    transform: rotate(-16deg);
  }
}

@keyframes orbit-tilt-reverse {
  0%,
  100% {
    transform: rotate(34deg);
  }

  50% {
    transform: rotate(22deg);
  }
}

@keyframes orbit-pulse {
  0%,
  100% {
    opacity: 0.75;
  }

  50% {
    opacity: 1;
  }
}

@include motion-reduce {
  .atom-scene,
  .atom-scene__orbit {
    animation: none;
  }

  .atom-scene__electron {
    display: none;
  }
}
</style>
