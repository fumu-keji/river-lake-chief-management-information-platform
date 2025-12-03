<template>
  <echart-render
    ref="renderRef"
    :options="renderOptions"
    :chartModel="renderModel"
  />
</template>
<script setup>
import { ref, useAttrs, onMounted } from "vue";
import * as echarts from "echarts/core";
const attrs = useAttrs();
let renderRef = ref(null);
let renderOptions = ref(null);
let renderModel = ref("");
onMounted(() => {
  initChart();
});
function initChart() {
  let optionRow = {
    color: ["#4EA8FF", "#3A81C7", "#11467E", "#98D8C8", "#FFA500"],
    tooltip: {
      trigger: "axis",
    },
    legend: {
      data: ["经济效益", "社会效益", "生态效益"],
      textStyle: {
        color: "#fff",
      },
    },
    xAxis: {
      type: "category",
      data: ["Q1", "Q2", "Q3", "Q4", "预测Q1", "预测Q2"],
      axisLine: {
        lineStyle: {
          color: "#4EA8FF",
        },
      },
      axisLabel: {
        color: "#fff",
      },
    },
    yAxis: {
      type: "value",
      axisLine: {
        lineStyle: {
          color: "#4EA8FF",
        },
      },
      axisLabel: {
        color: "#fff",
      },
      splitLine: {
        lineStyle: {
          color: "rgba(78, 168, 255, 0.2)",
        },
      },
    },
    series: [
      {
        name: "经济效益",
        type: "bar",
        stack: "总量",
        data: [120, 132, 145, 160, 175, 190],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "#4EA8FF",
            },
            {
              offset: 1,
              color: "#3A81C7",
            },
          ]),
        },
      },
      {
        name: "社会效益",
        type: "bar",
        stack: "总量",
        data: [80, 85, 90, 95, 100, 105],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "#11467E",
            },
            {
              offset: 1,
              color: "#0A2A4E",
            },
          ]),
        },
      },
      {
        name: "生态效益",
        type: "bar",
        stack: "总量",
        data: [60, 65, 70, 75, 80, 85],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "#98D8C8",
            },
            {
              offset: 1,
              color: "#6BA8A0",
            },
          ]),
        },
      },
    ],
  };
  if (optionRow) {
    renderOptions.value = optionRow;
    renderModel.value = attrs.darkModel ? "dark" : "light";
    renderRef.value.initRenderChart();
  }
}
defineExpose({
  initChart,
});
</script>
