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
    color: ["#4EA8FF", "#3A81C7", "#11467E", "#FF8C42", "#FFA500"],
    tooltip: {
      trigger: "item",
    },
    radar: {
      indicator: [
        {
          name: "技术可行性",
          max: 100,
        },
        {
          name: "经济效益",
          max: 100,
        },
        {
          name: "环境影响",
          max: 100,
        },
        {
          name: "实施难度",
          max: 100,
        },
        {
          name: "社会接受度",
          max: 100,
        },
        {
          name: "风险控制",
          max: 100,
        },
      ],
      splitLine: {
        lineStyle: {
          color: "rgba(78, 168, 255, 0.3)",
        },
      },
      axisLine: {
        lineStyle: {
          color: "rgba(78, 168, 255, 0.5)",
        },
      },
      splitArea: {
        areaStyle: {
          color: ["rgba(78, 168, 255, 0.1)", "rgba(78, 168, 255, 0.05)"],
        },
      },
    },
    series: [
      {
        type: "radar",
        data: [
          {
            value: [85, 78, 92, 65, 88, 75],
            name: "方案A",
            lineStyle: {
              color: "#4EA8FF",
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "rgba(78, 168, 255, 0.5)",
                },
                {
                  offset: 1,
                  color: "rgba(78, 168, 255, 0.1)",
                },
              ]),
            },
          },
          {
            value: [75, 85, 80, 78, 82, 88],
            name: "方案B",
            lineStyle: {
              color: "#3A81C7",
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "rgba(58, 129, 199, 0.5)",
                },
                {
                  offset: 1,
                  color: "rgba(58, 129, 199, 0.1)",
                },
              ]),
            },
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
