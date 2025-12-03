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
      trigger: "axis",
      axisPointer: {
        type: "shadow",
      },
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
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
    yAxis: {
      type: "category",
      data: ["张三", "李四", "王五", "赵六", "钱七", "孙八", "周九", "吴十"],
      axisLine: {
        lineStyle: {
          color: "#4EA8FF",
        },
      },
      axisLabel: {
        color: "#fff",
      },
    },
    series: [
      {
        name: "综合得分",
        type: "bar",
        data: [95, 92, 88, 85, 83, 80, 78, 75],
        itemStyle: {
          color: (params) => {
            const colors = [
              "#4EA8FF",
              "#6BA3E5",
              "#3A81C7",
              "#11467E",
              "#2C5F8D",
              "#1E5A8E",
              "#4B8BC7",
              "#366BA3",
            ];
            return colors[params.dataIndex];
          },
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
