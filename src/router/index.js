import { createRouter, createWebHashHistory } from "vue-router";
// 引入模块路由

const routes = [
  {
    path: "/",
    component: () => import("@/components/singleComponent/Skeleton.vue"),
    redirect: { name: "RiverLakeDashboard" },
    children: [
      {
        path: "RiverLakeDashboard",
        name: "RiverLakeDashboard",
        meta: { activeMenuIndex: ""},
        component: () => import("@/views/business/RiverLakeDashboard/RiverLakeDashboard.vue"),
      },
      {
        path: "SupervisionDashboard",
        name: "SupervisionDashboard",
        meta: { activeMenuIndex: ""},
        component: () => import("@/views/business/SupervisionDashboard/SupervisionDashboard.vue"),
      },
      {
        path: "PerformanceDashboard",
        name: "PerformanceDashboard",
        meta: { activeMenuIndex: ""},
        component: () => import("@/views/business/PerformanceDashboard/PerformanceDashboard.vue"),
      },
      {
        path: "DecisionDashboard",
        name: "DecisionDashboard",
        meta: { activeMenuIndex: ""},
        component: () => import("@/views/business/DecisionDashboard/DecisionDashboard.vue"),
      },

    ],
  },

];
export const router = createRouter({
    history: createWebHashHistory(),
    routes: routes
});
