type ClipNotification = {
  action: "added" | "deleted";
  title: string;
  platform: string;
  url: string;
  metricValue?: number;
  metricLabel?: string;
  actor: string;
};

const DISCORD_COLORS = {
  added: 0x22c55e,
  deleted: 0xef4444,
} as const;

export async function notifyDiscordClipChange(notification: ClipNotification) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL?.trim();
  if (!webhookUrl) return { sent: false, reason: "missing_webhook" } as const;

  const actionLabel = notification.action === "added" ? "Clip añadido" : "Clip eliminado";
  const fields = [
    { name: "Plataforma", value: notification.platform, inline: true },
    { name: "Administrador", value: notification.actor, inline: true },
    { name: "URL", value: notification.url, inline: false },
  ];

  if (notification.action === "added" && notification.metricValue !== undefined) {
    fields.push({
      name: "Métrica",
      value: `${notification.metricValue.toLocaleString("es-MX")} ${notification.metricLabel || ""}`.trim(),
      inline: true,
    });
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        username: "BrayantheClips Admin",
        embeds: [
          {
            title: actionLabel,
            description: notification.title,
            color: DISCORD_COLORS[notification.action],
            fields,
            footer: { text: "Suite de Administración · BrayantheClips" },
            timestamp: new Date().toISOString(),
          },
        ],
      }),
    });

    if (!response.ok) {
      console.warn(`[Discord] Webhook respondió con HTTP ${response.status}`);
      return { sent: false, reason: "discord_error" } as const;
    }

    return { sent: true } as const;
  } catch (error) {
    console.warn("[Discord] No se pudo enviar la notificación", error);
    return { sent: false, reason: "network_error" } as const;
  }
}
