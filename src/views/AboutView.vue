<template>
  <div class="about">
    <GeoLocation/>
    <NowWeather/>

  </div>
</template>

<script>
import GeoLocation from '@/components/GeoLocation.vue';
import NowWeather from '@/components/NowWeather.vue';

export default {
  components:{
    GeoLocation,
    NowWeather,

  }
  }
</script>