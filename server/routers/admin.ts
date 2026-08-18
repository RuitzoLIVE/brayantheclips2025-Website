import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { customClips, adminCollaborators, users, hiddenClips, adminAuditLogs } from "../../drizzle/schema";
import { desc, eq } from "drizzle-orm";
import { notifyDiscordClipChange } from "../discord";

const OWNER_OPEN_ID = process.env.OWNER_OPEN_ID?.trim();
const OWNER_EMAIL = process.env.OWNER_EMAIL?.trim() || "owner@manus.im";

async function verifyAdmin(user: any) {
  if (!user) {
    throw new TRPCError({ code: "UNAUTHORIZED", message: "Debes iniciar sesión para acceder al panel de administración." });
  }

  // El propietario del proyecto siempre tiene acceso absoluto
  if (OWNER_OPEN_ID && user.openId === OWNER_OPEN_ID) {
    return true;
  }
  if (user.role === "admin") {
    return true;
  }

  // Verificar si está registrado como colaborador autorizado en la base de datos
  const db = await getDb();
  if (!db) return false;

  const [collab] = await db.select().from(adminCollaborators).where(eq(adminCollaborators.email, user.email || "")).limit(1);
  if (collab) {
    return true;
  }

  throw new TRPCError({ code: "FORBIDDEN", message: "Acceso denegado. Solo el propietario o colaboradores autorizados pueden administrar el sitio." });
}

export const adminRouter = router({
  checkAccess: protectedProcedure.query(async ({ ctx }) => {
    try {
      await verifyAdmin(ctx.user);
      return { authorized: true, email: ctx.user.email, name: ctx.user.name };
    } catch {
      return { authorized: false, email: ctx.user.email, name: ctx.user.name };
    }
  }),

  listCustomClips: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];
    const clips = await db.select().from(customClips);
    return clips;
  }),

  addClip: protectedProcedure
    .input(
      z.object({
        platform: z.enum(["twitch", "youtube", "instagram", "kick"]),
        title: z.string().min(1, "El título es obligatorio"),
        url: z.string().url("Debe ser una URL válida"),
        thumbnail: z.string().optional(),
        duration: z.string().optional(),
        date: z.string().min(1, "La fecha es obligatoria"),
        category: z.string().optional(),
        description: z.string().optional(),
        metricLabel: z.string().min(1),
        metricValue: z.number().min(0),
      })
    )
    .mutation(async ({ ctx, input }) => {
      await verifyAdmin(ctx.user);
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Base de datos no disponible." });

      await db.insert(customClips).values({
        platform: input.platform,
        title: input.title,
        url: input.url,
        thumbnail: input.thumbnail || null,
        duration: input.duration || null,
        date: input.date,
        category: input.category || null,
        description: input.description || null,
        metricLabel: input.metricLabel,
        metricValue: input.metricValue,
        createdBy: ctx.user.name || "Administrador autorizado",
      });

      await notifyDiscordClipChange({
        action: "added",
        title: input.title,
        platform: input.platform,
        url: input.url,
        metricValue: input.metricValue,
        metricLabel: input.metricLabel,
        actor: ctx.user.name || "Administrador autorizado",
      });

      return { success: true };
    }),

  deleteClip: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      await verifyAdmin(ctx.user);
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Base de datos no disponible." });

      const [clip] = await db.select().from(customClips).where(eq(customClips.id, input.id)).limit(1);
      await db.delete(customClips).where(eq(customClips.id, input.id));

      if (clip) {
        const adminName = ctx.user.name || "Administrador autorizado";
        await db.insert(adminAuditLogs).values({
          action: "deleted",
          clipTitle: clip.title,
          platform: clip.platform,
          adminName,
        });
        await notifyDiscordClipChange({
          action: "deleted",
          title: clip.title,
          platform: clip.platform,
          url: clip.url,
          actor: adminName,
        });
      }

      return { success: true };
    }),

  listHiddenClips: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];
    return await db.select().from(hiddenClips);
  }),

  hideStaticClip: protectedProcedure
    .input(z.object({ clipId: z.string(), title: z.string(), platform: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await verifyAdmin(ctx.user);
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Base de datos no disponible." });

      await db.insert(hiddenClips).values({
        clipId: input.clipId,
        title: input.title,
        platform: input.platform,
        hiddenBy: ctx.user.name || "Administrador autorizado",
      }).onDuplicateKeyUpdate({ set: { title: input.title } });

      const adminName = ctx.user.name || "Administrador autorizado";
      await db.insert(adminAuditLogs).values({
        action: "deleted",
        clipTitle: input.title,
        platform: input.platform,
        adminName,
      });
      await notifyDiscordClipChange({
        action: "deleted",
        title: input.title,
        platform: input.platform,
        url: `Estático (${input.clipId})`,
        actor: adminName,
      });

      return { success: true };
    }),

  restoreStaticClip: protectedProcedure
    .input(z.object({ clipId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await verifyAdmin(ctx.user);
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Base de datos no disponible." });

      const [hidden] = await db.select().from(hiddenClips).where(eq(hiddenClips.clipId, input.clipId)).limit(1);
      await db.delete(hiddenClips).where(eq(hiddenClips.clipId, input.clipId));

      if (hidden) {
        const adminName = ctx.user.name || "Administrador autorizado";
        await db.insert(adminAuditLogs).values({
          action: "restored",
          clipTitle: hidden.title,
          platform: hidden.platform,
          adminName,
        });
        await notifyDiscordClipChange({
          action: "restored",
          title: hidden.title,
          platform: hidden.platform,
          url: `Estático (${hidden.clipId})`,
          actor: adminName,
        });
      }

      return { success: true };
    }),

  listAuditLogs: protectedProcedure.query(async ({ ctx }) => {
    await verifyAdmin(ctx.user);
    const db = await getDb();
    if (!db) return [];
    return await db.select().from(adminAuditLogs).orderBy(desc(adminAuditLogs.createdAt)).limit(100);
  }),

  listCollaborators: protectedProcedure.query(async ({ ctx }) => {
    await verifyAdmin(ctx.user);
    const db = await getDb();
    if (!db) return [];
    return await db.select().from(adminCollaborators);
  }),

  addCollaborator: protectedProcedure
    .input(z.object({ email: z.string().email(), name: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      await verifyAdmin(ctx.user);
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Base de datos no disponible." });

      await db.insert(adminCollaborators).values({
        email: input.email,
        name: input.name,
        addedBy: ctx.user.email || "Propietario",
      });

      return { success: true };
    }),

  removeCollaborator: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      await verifyAdmin(ctx.user);
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Base de datos no disponible." });

      await db.delete(adminCollaborators).where(eq(adminCollaborators.id, input.id));
      return { success: true };
    }),
});
