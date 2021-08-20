<template>
  <a v-if="isExternal(to)" :href="to" target="_blank" rel="noopener">
    <slot />
  </a>
  <router-link v-else :to="to">
    <slot />
  </router-link>
</template>

<script>
  import { isExternal } from '@/utils/validate';

  export default {
    props: {
      to: {
        type: String,
      },
    },
    data() {
      return {
        isExternal,
      };
    },
  };
</script>
