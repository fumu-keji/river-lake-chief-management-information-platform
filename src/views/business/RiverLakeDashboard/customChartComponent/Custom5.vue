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
      "#1E88E5",
      "#42A5F5",
      "#64B5F6",
      "#90CAF9",
      "#BBDEFB",
    ],
    tooltip: {
      trigger: "axis",
    },
    radar: {
      indicator: [
        {
          name: "水质状况",
          max: 100,
        },
        {
          name: "生态健康",
          max: 100,
        },
        {
          name: "生物多样性",
          max: 100,
        },
        {
          name: "污染控制",
          max: 100,
        },
        {
          name: "景观价值",
          max: 100,
        },
        {
          name: "防洪能力",
          max: 100,
        },
      ],
      shape: "polygon",
      splitNumber: 4,
      axisName: {
        color: "#fff",
        fontSize: 12,
      },
      splitLine: {
        lineStyle: {
          color: "rgba(78, 168, 255, 0.3)",
        },
      },
      splitArea: {
        show: false,
      },
      axisLine: {
        lineStyle: {
          color: "rgba(78, 168, 255, 0.5)",
        },
      },
    },
    series: [
      {
        name: "健康指数",
        type: "radar",
        data: [
          {
            value: [85, 78, 92, 88, 75, 90],
            name: "综合评分",
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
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
            lineStyle: {
              color: "#4EA8FF",
              width: 2,
            },
            itemStyle: {
              color: "#4EA8FF",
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
