export function isActivationKey(key: string) {
  return key === "Enter" || key === " ";
}

export function getClipCardAriaLabels(platform: string, title: string) {
  return {
    article: `Clip de ${platform}: ${title}`,
    focus: `Abrir vista de enfoque de ${title}`,
    original: `Abrir clip original: ${title}`,
  };
}
