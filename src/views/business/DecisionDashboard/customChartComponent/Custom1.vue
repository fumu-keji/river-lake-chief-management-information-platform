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
    color: ["#4EA8FF", "#3A81C7", "#11467E", "#FF8C42", "#FF6B6B"],
    grid: {
      left: "10%",
      right: "10%",
      top: "20%",
      bottom: "20%",
    },
    tooltip: {
      trigger: "axis",
    },
    legend: {
      data: ["当前趋势", "预测趋势", "历史趋势"],
      textStyle: {
        color: "#fff",
      },
    },
    xAxis: {
      type: "category",
      data: ["2024", "2025", "2026", "2027", "2028", "2029"],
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
        name: "当前趋势",
        type: "line",
        data: [65, 72, 78, 82, 85, 88],
        smooth: true,
        lineStyle: {
          width: 3,
        },
        itemStyle: {
          color: "#4EA8FF",
        },
      },
      {
        name: "预测趋势",
        type: "line",
        data: [68, 75, 82, 88, 92, 95],
        smooth: true,
        lineStyle: {
          width: 3,
          type: "dashed",
        },
        itemStyle: {
          color: "#3A81C7",
        },
      },
      {
        name: "历史趋势",
        type: "line",
        data: [55, 60, 65, 68, 70, 72],
        smooth: true,
        lineStyle: {
          width: 3,
        },
        itemStyle: {
          color: "#11467E",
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
