export const KICK_PLAYER_SRC = "https://player.kick.com/brayanthecrack";
export const KICK_CHAT_SRC = "https://chat.kick.cx/embed/brayanthecrack";
export const KICK_THUMBNAIL_FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360' viewBox='0 0 640 360'%3E%3Crect width='640' height='360' fill='%230b0b0b'/%3E%3Ctext x='320' y='180' fill='%23ffffff' text-anchor='middle' font-family='Arial' font-size='24'%3EMiniatura no disponible%3C/text%3E%3C/svg%3E";

export function shouldShowKickPlayer(isLive: boolean | null | undefined) {
  return isLive === true;
}
