<template>
    <div class="geo-location">
        <input type="search" name="" id="" v-model="city" placeholder="请输入城市名称" @change="getData()">
    </div>
</template>

<script>
import axios from "axios";
import { API_CITY, KEY } from "@/common/constrant";

export default {
    data() {
        return {
            city: ""
        };
    },
    methods: {
        getData() {
            axios.get(API_CITY, {
                params: {
                    key: KEY,
                    location: this.city
                }
            }).then(res => {
                console.log(res.data); // 打印返回的数据
                if (res.data && res.data.location && res.data.location.length > 0) {
                    // 确保 location 数组存在且不为空
                    this.$store.dispatch("updateLocationAction", res.data.location[0]);
                } else {
                    console.error('Location data is undefined or empty');
                }
            }).catch(error => {
                console.error('Error fetching data:', error);
            });
        }
    },
    mounted() {
        this.getData();
    }
};
</script>

<style scoped>
/* 你的样式 */
</style>