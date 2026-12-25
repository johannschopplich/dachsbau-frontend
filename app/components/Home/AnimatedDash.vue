<template>
  <svg
    viewBox="0 0 400 200"
    fill="none"
    class="opacity-0 h-full w-full scale-110 left-0 absolute overflow-visible group-hover:opacity-100 -top-1"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      class="dash stroke-secondary-400"
      d="M283.343 5C80 18.5 -0.959571 88.5336 3.14407 134.5C7.24771 180.466 87.4593 207.701 215.484 193C345.968 178.016 400.444 135.029 396.832 93.8304C393.22 52.6322 321.5 23.5 193.5 38"
      stroke-width="3%"
      stroke-linecap="square"
      pathLength="1"
    />
  </svg>
</template>

<style scoped>
.dash {
  stroke-dasharray: 0 1;
}

.group:hover .dash {
  stroke-dasharray: 1 1;
  transition: stroke-dasharray 500ms cubic-bezier(0.75, 0, 0.25, 1);
}
</style>
