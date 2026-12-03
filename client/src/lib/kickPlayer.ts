export const KICK_PLAYER_SRC = "https://player.kick.com/brayanthecrack";
export const KICK_CHAT_SRC = "https://chat.kick.cx/embed/brayanthecrack";

export function shouldShowKickPlayer(isLive: boolean | null | undefined) {
  return isLive === true;
}
