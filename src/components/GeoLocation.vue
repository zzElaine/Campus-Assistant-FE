<template>
    <div class="geo-location">
        <input type="search" name="" id="" v-model="city" placeholder="请输入城市名称" @change="getData()">
    </div>
</template>

<script>
import axios from "axios";
import { API_CITY,KEY } from "@/common/constrant";
export default {
    data(){
        return {
            "city":""
        }
    },
    methods: {
        getData(){
            axios.get(API_CITY,{
                params:{
                    key:KEY,
                    location: this.city

                }
            }).then(res=>{
                console.log(res.data);
                console.log(this.city);
            })
        }
    },
    mounted(){
        this.getData()
    }
};
</script>
<style scoped>

</style>