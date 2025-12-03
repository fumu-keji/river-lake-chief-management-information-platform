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
      "#2E7DA2",
      "#5A9FD4",
      "#7BB8E8",
      "#9CC9ED",
      "#BFDAF2",
    ],
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(0,0,0,0.8)",
      borderColor: "#3A81C7",
      textStyle: {
        color: "#fff",
      },
    },
    radar: {
      indicator: [
        {
          name: "河道污染",
          max: 200,
        },
        {
          name: "垃圾堆积",
          max: 300,
        },
        {
          name: "违法建筑",
          max: 100,
        },
        {
          name: "水质异常",
          max: 100,
        },
        {
          name: "生态破坏",
          max: 80,
        },
        {
          name: "其他问题",
          max: 50,
        },
      ],
      axisName: {
        color: "#fff",
      },
      splitLine: {
        lineStyle: {
          color: "rgba(58, 129, 199, 0.2)",
        },
      },
      splitArea: {
        areaStyle: {
          color: ["rgba(58, 129, 199, 0.1)", "rgba(58, 129, 199, 0.05)"],
        },
      },
      axisLine: {
        lineStyle: {
          color: "rgba(58, 129, 199, 0.3)",
        },
      },
    },
    series: [
      {
        type: "radar",
        data: [
          {
            value: [156, 238, 89, 67, 45, 32],
            name: "问题分布",
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "rgba(78, 168, 255, 0.5)",
                },
                {
                  offset: 1,
                  color: "rgba(58, 129, 199, 0.3)",
                },
              ]),
            },
            lineStyle: {
              color: "#4EA8FF",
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
