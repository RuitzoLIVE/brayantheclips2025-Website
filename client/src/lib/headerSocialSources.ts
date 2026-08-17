export type HeaderSocialSource = {
  label: string;
  href: string;
  platform: "youtube" | "instagram";
  highlighted?: boolean;
};

export const HEADER_SOCIAL_SOURCES: HeaderSocialSource[] = [
  {
    label: "RuitzoLIVE",
    href: "https://www.youtube.com/@RuitzoLIVE",
    platform: "youtube",
    highlighted: true,
  },
  {
    label: "RuitClips",
    href: "https://www.youtube.com/@RuitClips",
    platform: "youtube",
  },
  {
    label: "@ruitzolive",
    href: "https://www.instagram.com/ruitzolive/",
    platform: "instagram",
  },
  {
    label: "@brayanthecrack_",
    href: "https://www.instagram.com/brayanthecrack_/",
    platform: "instagram",
  },
];
