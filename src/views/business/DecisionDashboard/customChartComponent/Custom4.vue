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
    color: [
      "#4EA8FF",
      "#3A81C7",
      "#11467E",
      "#FF8C42",
      "#FFA500",
      "#FF6B6B",
      "#98D8C8",
    ],
    tooltip: {
      trigger: "axis",
    },
    legend: {
      data: ["概率", "影响程度"],
      textStyle: {
        color: "#fff",
      },
    },
    xAxis: {
      type: "category",
      data: [
        "水质风险",
        "生态风险",
        "资金风险",
        "政策风险",
        "技术风险",
        "社会风险",
        "气候风险",
      ],
      axisLine: {
        lineStyle: {
          color: "#4EA8FF",
        },
      },
      axisLabel: {
        color: "#fff",
        rotate: 45,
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
        name: "概率",
        type: "bar",
        data: [85, 65, 45, 35, 55, 25, 75],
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
        name: "影响程度",
        type: "line",
        data: [75, 80, 60, 70, 50, 40, 85],
        lineStyle: {
          width: 3,
        },
        itemStyle: {
          color: "#FF8C42",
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
