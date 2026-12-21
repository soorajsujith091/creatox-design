export const lifeEvents = [
  { id: "onam", name: "Onam – Createonam 3.0" },
  { id: "new-year", name: "New Year" },
  { id: "world-cup", name: "World Cup 2026" },
  { id: "team-outings", name: "Team outings" },
  { id: "birthday", name: "Birthday celebration" },
] as const;

export type LifeEventId = typeof lifeEvents[number]["id"];
type MediaEventId = LifeEventId | "celebrations" | "studio";

type Photo = {
  type: "photo";
  src: string;
  title: string;
  event: MediaEventId;
  width: number;
  height: number;
};

type Video = {
  type: "video";
  src: string;
  title: string;
  event: MediaEventId;
  poster?: string;
};

export type LifeMedia = Photo | Video;

const albumPhotos: Record<string, Omit<Photo, "src" | "type">> = {
  "/images/life-at-creatox-celebration-white.webp": { title: "Celebrating together at Creatox", event: "celebrations", width: 1024, height: 682 },
  "/images/life-at-creatox-team-trees.jpg": { title: "The team outdoors", event: "team-outings", width: 1024, height: 682 },
  "/images/life-at-creatox-resort-gathering.jpg": { title: "Our resort gathering", event: "team-outings", width: 900, height: 900 },
  "/images/life-at-creatox-rock-mountain.jpg": { title: "A mountain outing", event: "team-outings", width: 900, height: 900 },
  "/images/life-at-creatox-moments.jpg": { title: "Moments together", event: "team-outings", width: 900, height: 900 },
};

const eventMedia: LifeMedia[] = [
  { type: "photo", src: "/images/team/life-at-creatox-iris-hero.jpg", title: "Createonam 3.0 – Together for Onam", event: "onam", width: 1440, height: 960 },
  { type: "video", src: "/images/life@creatox/Onam%20%E2%80%93%20Createonam%203.0/Creatonam%203.0.mp4", title: "Createonam 3.0 – Onam highlights", event: "onam" },
  { type: "video", src: "/images/life@creatox/New%20Year/new%20year.mp4", title: "New Year celebration", event: "new-year" },
  { type: "video", src: "/images/life@creatox/World%20Cup%202026/world%20cup.mp4", title: "World Cup 2026 highlights", event: "world-cup" },

];

export function getLifeMedia(images: string[]): LifeMedia[] {
  const photos: Photo[] = images.map(src => ({
    type: "photo",
    src,
    ...(albumPhotos[src] ?? { title: "Life at Creatox", event: "studio", width: 900, height: 900 }),
  }));
  return [...eventMedia, ...photos];
}






