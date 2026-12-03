export const KICK_PLAYER_SRC = "https://kick.com/brayanthecrack";

export function shouldShowKickPlayer(isLive: boolean | null | undefined) {
  return isLive === true;
}
