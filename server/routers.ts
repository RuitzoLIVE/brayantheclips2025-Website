import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { clipsRouter } from "./routers/clips";
import { kickRouter } from "./routers/kick";
import { siteRouter } from "./routers/site";
import { youtubeRouter } from "./routers/youtube";
import { adminRouter } from "./routers/admin";
import { COOKIE_NAME } from "@shared/const";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),
  clips: clipsRouter,
  kick: kickRouter,
  site: siteRouter,
  youtube: youtubeRouter,
  admin: adminRouter,
});

export type AppRouter = typeof appRouter;
