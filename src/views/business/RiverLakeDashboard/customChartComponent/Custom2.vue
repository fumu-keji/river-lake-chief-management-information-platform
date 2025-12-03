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
    color: ["#66BB6A", "#42A5F5", "#FFA726", "#EF5350"],
    tooltip: {
      trigger: "item",
    },
    series: [
      {
        name: "pH值",
        type: "gauge",
        min: 6,
        max: 9,
        splitNumber: 3,
        radius: "80%",
        axisLine: {
          lineStyle: {
            width: 15,
            color: [
              [0.3, "#EF5350"],
              [0.7, "#FFA726"],
              [1, "#66BB6A"],
            ],
          },
        },
        pointer: {
          itemStyle: {
            color: "#4EA8FF",
          },
        },
        axisTick: {
          distance: -20,
          length: 8,
          lineStyle: {
            color: "#fff",
            width: 2,
          },
        },
        splitLine: {
          distance: -20,
          length: 15,
          lineStyle: {
            color: "#fff",
            width: 4,
          },
        },
        axisLabel: {
          color: "#fff",
          distance: 40,
          fontSize: 12,
        },
        detail: {
          valueAnimation: true,
          formatter: "{value}",
          color: "#4EA8FF",
          fontSize: 20,
          offsetCenter: [0, "70%"],
        },
        data: [
          {
            value: 7.2,
            name: "当前pH值",
          },
        ],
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
