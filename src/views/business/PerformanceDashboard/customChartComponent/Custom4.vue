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
      "#3A81C7",
      "#4EA8FF",
      "#11467E",
      "#6BA3E5",
      "#2C5F8D",
      "#1E5A8E",
      "#4B8BC7",
      "#366BA3",
    ],
    tooltip: {
      trigger: "item",
    },
    radar: {
      indicator: [
        {
          name: "巡河频次",
          max: 100,
        },
        {
          name: "问题发现",
          max: 100,
        },
        {
          name: "处理效率",
          max: 100,
        },
        {
          name: "群众满意度",
          max: 100,
        },
        {
          name: "报告质量",
          max: 100,
        },
        {
          name: "整改落实",
          max: 100,
        },
      ],
      axisName: {
        color: "#fff",
      },
      splitLine: {
        lineStyle: {
          color: "rgba(78, 168, 255, 0.3)",
        },
      },
      splitArea: {
        areaStyle: {
          color: ["rgba(78, 168, 255, 0.1)", "rgba(78, 168, 255, 0.05)"],
        },
      },
      axisLine: {
        lineStyle: {
          color: "rgba(78, 168, 255, 0.5)",
        },
      },
    },
    series: [
      {
        name: "综合评估",
        type: "radar",
        data: [
          {
            value: [92, 85, 88, 95, 82, 90],
            name: "履职能力",
            itemStyle: {
              color: "#4EA8FF",
            },
            areaStyle: {
              color: new echarts.graphic.RadialGradient(0.5, 0.5, 1, [
                {
                  offset: 0,
                  color: "rgba(78, 168, 255, 0.4)",
                },
                {
                  offset: 1,
                  color: "rgba(78, 168, 255, 0.1)",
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
