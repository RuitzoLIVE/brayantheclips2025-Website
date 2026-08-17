import { publicProcedure, router } from "../_core/trpc";

export const siteRouter = router({
  appTitle: publicProcedure.query(() => ({
    title: process.env.VITE_APP_TITLE?.trim() || "BrayantheClips",
  })),
});
