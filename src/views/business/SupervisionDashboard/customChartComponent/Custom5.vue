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
    color: ["#3A81C7", "#4EA8FF", "#11467E", "#2E7DA2", "#5A9FD4"],
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(0,0,0,0.8)",
      borderColor: "#3A81C7",
      textStyle: {
        color: "#fff",
      },
    },
    legend: {
      data: ["平均处理时间", "最快处理时间", "最慢处理时间"],
      textStyle: {
        color: "#fff",
      },
    },
    xAxis: {
      type: "category",
      data: ["河道清理", "水质监测", "排污排查", "岸线整治", "生态修复"],
      axisLine: {
        lineStyle: {
          color: "#3A81C7",
        },
      },
      axisLabel: {
        color: "#fff",
        interval: 0,
        rotate: 45,
      },
    },
    yAxis: {
      type: "value",
      name: "小时",
      nameTextStyle: {
        color: "#fff",
      },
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
        name: "平均处理时间",
        type: "line",
        data: [24, 12, 36, 48, 72],
        smooth: true,
        lineStyle: {
          color: "#4EA8FF",
          width: 3,
        },
        itemStyle: {
          color: "#4EA8FF",
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(78, 168, 255, 0.3)",
            },
            {
              offset: 1,
              color: "rgba(78, 168, 255, 0.1)",
            },
          ]),
        },
      },
      {
        name: "最快处理时间",
        type: "line",
        data: [12, 6, 18, 24, 36],
        smooth: true,
        lineStyle: {
          color: "#3A81C7",
          width: 2,
        },
        itemStyle: {
          color: "#3A81C7",
        },
      },
      {
        name: "最慢处理时间",
        type: "line",
        data: [48, 24, 72, 96, 120],
        smooth: true,
        lineStyle: {
          color: "#FF9F40",
          width: 2,
        },
        itemStyle: {
          color: "#FF9F40",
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
