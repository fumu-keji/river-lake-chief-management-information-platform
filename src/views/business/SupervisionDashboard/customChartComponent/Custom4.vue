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
    color: ["#3A81C7", "#FF9F40"],
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(0,0,0,0.8)",
      borderColor: "#3A81C7",
      textStyle: {
        color: "#fff",
      },
    },
    legend: {
      data: ["整改前", "整改后"],
      textStyle: {
        color: "#fff",
      },
    },
    xAxis: {
      type: "category",
      data: ["水质", "环境", "生态", "景观", "满意度"],
      axisLine: {
        lineStyle: {
          color: "#3A81C7",
        },
      },
      axisLabel: {
        color: "#fff",
      },
    },
    yAxis: {
      type: "value",
      max: 100,
      axisLine: {
        lineStyle: {
          color: "#3A81C7",
        },
      },
      axisLabel: {
        color: "#fff",
      },
      splitLine: {
        lineStyle: {
          color: "rgba(58, 129, 199, 0.2)",
        },
      },
    },
    series: [
      {
        name: "整改前",
        type: "bar",
        data: [45, 52, 38, 41, 35],
        itemStyle: {
          color: "#FF9F40",
        },
      },
      {
        name: "整改后",
        type: "bar",
        data: [85, 88, 82, 79, 92],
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
