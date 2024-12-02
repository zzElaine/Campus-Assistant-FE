<template>
  <div class="home">
    <GeoLocation/>
    <FutureWeater/>
  </div>
</template>

<script>
// @ is an alias to /src
import FutureWeater from '@/components/FutureWeater.vue'
import GeoLocation from '@/components/GeoLocation.vue';

export default {
  name: 'HomeView',
  components: {
    FutureWeater,
    GeoLocation
  }
}
</script>
