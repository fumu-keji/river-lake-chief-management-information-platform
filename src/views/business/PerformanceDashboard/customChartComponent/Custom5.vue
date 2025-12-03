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
    color: ["#3A81C7", "#4EA8FF", "#11467E", "#6BA3E5", "#2C5F8D"],
    tooltip: {
      trigger: "axis",
    },
    legend: {
      data: ["履职得分", "处理效率"],
      textStyle: {
        color: "#fff",
      },
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: [
        "1月",
        "2月",
        "3月",
        "4月",
        "5月",
        "6月",
        "7月",
        "8月",
        "9月",
        "10月",
        "11月",
        "12月",
      ],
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
        name: "履职得分",
        type: "line",
        smooth: true,
        data: [82, 85, 83, 87, 89, 91, 88, 92, 90, 93, 91, 88],
        itemStyle: {
          color: "#4EA8FF",
        },
        lineStyle: {
          color: "#4EA8FF",
        },
      },
      {
        name: "处理效率",
        type: "line",
        smooth: true,
        data: [78, 82, 80, 85, 88, 90, 87, 92, 89, 94, 92, 90],
        itemStyle: {
          color: "#6BA3E5",
        },
        lineStyle: {
          color: "#6BA3E5",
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
