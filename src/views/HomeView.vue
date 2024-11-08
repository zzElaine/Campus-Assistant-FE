<template>
  <div class="home">
    <FutureWeater/>
  </div>
</template>

<script>
// @ is an alias to /src
import FutureWeater from '@/components/FutureWeater.vue'

export default {
  name: 'HomeView',
  components: {
    FutureWeater
  }
}
</script>
