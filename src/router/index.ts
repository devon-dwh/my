import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";

const routeOrder = [
  "home",
  "locate",
  "notes",
  "image",
  "bookmarks",
  "shortlinks",
  "tools",
  "apikeys",
  "visits",
  "messages",
  "admin",
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    return { top: 0, behavior: "smooth" };
  },
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    {
      path: "/locate",
      name: "locate",
      component: () => import("../views/RoughlyHereView.vue"),
    },
    {
      path: "/notes",
      name: "notes",
      component: () => import("../views/NotesView.vue"),
    },
    {
      path: "/tools",
      name: "tools",
      component: () => import("../views/ToolsView.vue"),
    },
    {
      path: "/bookmarks",
      name: "bookmarks",
      component: () => import("../views/BookmarksView.vue"),
    },
    {
      path: "/image",
      name: "image",
      component: () => import("../views/ImageView.vue"),
    },
    {
      path: "/admin",
      name: "admin",
      component: () => import("../views/AdminView.vue"),
    },
    {
      path: "/links",
      name: "shortlinks",
      component: () => import("../views/ShortLinksView.vue"),
    },
    {
      path: "/messages",
      name: "messages",
      component: () => import("../views/MessagesView.vue"),
    },
    {
      path: "/apikeys",
      name: "apikeys",
      component: () => import("../views/ApiKeysView.vue"),
    },
    {
      path: "/visits",
      name: "visits",
      component: () => import("../views/VisitAnalyticsView.vue"),
    },
    {
      path: "/:pathMatch(.*)*",
      redirect: "/",
    },
  ],
});

router.beforeEach((to, from, next) => {
  if (from.name && to.name) {
    const fromIndex = routeOrder.indexOf(from.name as string);
    const toIndex = routeOrder.indexOf(to.name as string);
    const direction = toIndex >= fromIndex ? "forward" : "backward";
    document.documentElement.setAttribute("data-transition-direction", direction);
  }
  next();
});

export default router;
