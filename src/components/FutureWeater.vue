<template>
  <div class="future-weather">
    <div>
        <h3>最后更新时间:{{ updateTime }}</h3>
    </div>
    <div class="chart-container" ref="chartContainer">
    </div>
  </div>
</template>

<script>
import axios from "axios";
import * as echarts from "echarts/core";
import { GridComponent } from "echarts/components";
import { LineChart } from "echarts/charts";
import { UniversalTransition } from "echarts/features";
import { CanvasRenderer } from "echarts/renderers";

echarts.use([GridComponent, LineChart, CanvasRenderer, UniversalTransition]);
import dayjs from "dayjs";
import { KEY,API_24H } from "@/common/constrant";
export default {
  data() {
    return {
      hourly: [],
      hourWeatherData: {
        fxTime: [],
        temp: [],
      },
      updateTime: "",
    };
  },
  methods: {
    //获取api数据
    getData() {
      axios
        .get(API_24H, {
          params: {
            key: KEY,
            //从storede state中获取location
            location: this.$store.state.location.id,
          },
        })
        .then((res) => {
          console.log(res.data);
          this.hourly = res.data.hourly;
          this.updateTime = dayjs(res.data.updateTime).format("YYYY-MM-DD HH:mm:ss")
          this.hourly.forEach((element) => {
            this.hourWeatherData.fxTime.push(element.fxTime);
            this.hourWeatherData.temp.push(element.temp);
          });
          this.initChart(
            this.hourWeatherData.fxTime,
            this.hourWeatherData.temp
          );
        //   let fxTimeHH = [];
        //   this.hourWeatherData.fxTime.forEach((element) => {
        //     fxTimeHH.push(dayjs(element).format("HH"));
        //   });
        //   console.log("~~~~~~~~~~~~"+fxTimeHH);
        //   this.initChart(fxTimeHH, this.hourWeatherData.temp);
        this.initChart(
            this.hourWeatherData.fxTime.map((element) =>
        dayjs(element).format("HH")),
        this.hourWeatherData.temp
        )
        });
    },
    initChart(xAxisData, seriesData) {
      var chartDom = this.$refs.chartContainer;
      var myChart = echarts.init(chartDom);
      var option;

      option = {
        xAxis: {
          type: "category",
          data: xAxisData,
        },
        yAxis: {
          type: "value",
        },
        series: [
          {
            data: seriesData,
            type: "line",
          },
        ],
      };

      option && myChart.setOption(option);
    },
  },
  mounted() {
    this.getData();
  },
};
</script>

<style scoped>
.chart-container {
  height: 20rem;
}
</style>