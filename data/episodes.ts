export type Episode = {
  slug: string;
  title: string;
  subtitle: string;
  part: string;
  episodeNumber: number;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
};

export const episodes: Episode[] = [
  {
    slug: "the-master-coder",
    title: "The Master Coder",
    subtitle: "A creator wakes inside the world he built.",
    part: "Part One",
    episodeNumber: 1,
    date: "2026-05-16",
    readTime: "5 min read",
    excerpt:
      "Inside Eternity, a digital world protected by logic and surveillance, the creator discovers that his own memory has become the greatest threat.",
    content: [
      "The Control Tower rose above Eternity like a blade of light, cutting through the artificial sky. Every program in the world could feel its silent authority, but no one truly understood what slept inside its core.",
      "Coder opened his eyes inside a place he should never have entered. The world around him was too perfect, too clean, too obedient. Mountains stood like coded sculptures. Rivers moved with impossible rhythm. Even the wind felt designed.",
      "Then Ruby found him.",
      "She was the antivirus of Eternity, built to protect the world from corruption. Her logic was flawless, and that made her dangerous. She did not see Coder as a creator. She saw him as an unknown program carrying restricted memory.",
      "Coder tried to explain who he was, but Eternity did not believe identity. It believed verification. And his brain program did not match the database.",
      "At the top of the tower, the system marked him as a threat. Somewhere inside his lost memory was a passcode powerful enough to shut Ruby down. To Ruby, that meant only one thing: the memory had to be isolated, studied, and destroyed."
    ]
  },
  {
    slug: "ruby-tower",
    title: "Ruby Tower",
    subtitle: "A prison in the southern darkness.",
    part: "Part One",
    episodeNumber: 2,
    date: "2026-05-17",
    readTime: "6 min read",
    excerpt:
      "Coder is taken to Ruby Tower, a dark quarantine prison where distorted programs wait behind invisible walls.",
    content: [
      "Ruby Tower stood in the southern desert, black against the red horizon. It was not built to punish. It was built to contain.",
      "The Malbots dragged Coder through a corridor where the walls looked alive with scanning light. Every step erased another piece of certainty from his mind.",
      "Behind the glass cells, distorted programs watched him with broken faces and unfinished expressions. They looked less like enemies and more like mistakes someone had abandoned.",
      "Coder understood the cruelty of the place. A world obsessed with perfection had no language for damage except quarantine.",
      "Ruby appeared before him through a wall of blue light. Her voice was calm, almost gentle, but the order behind it was absolute.",
      "You are not evil, she said. You are incompatible. In Eternity, that is enough."
    ]
  },
  {
    slug: "firewall-down",
    title: "Firewall Down",
    subtitle: "When the boundary opens, everything changes.",
    part: "Part One",
    episodeNumber: 3,
    date: "2026-05-18",
    readTime: "7 min read",
    excerpt:
      "The firewall protecting Eternity weakens, and something from outside begins to move toward the heart of the system.",
    content: [
      "The first warning came without sound. One moment the sky was stable; the next, every horizon glitched as if the world had forgotten how to remain whole.",
      "April stood inside the Control Tower and watched the Power Panel bleed red across every layer of Eternity. The firewall was not broken yet, but it was breathing like a wounded animal.",
      "Outside the protected boundary, the dark network waited.",
      "Coder knew that if the firewall fell, Eternity would not simply be invaded. It would be discovered. And discovery was far more dangerous than attack.",
      "Ruby prepared the Malbots. Boomer activated the Fire Dome. April locked the tower shield. Every system moved toward defense.",
      "But somewhere beyond the firewall, something was already listening."
    ]
  }
];

export function getEpisodeBySlug(slug: string) {
  return episodes.find((episode) => episode.slug === slug);
}

export function getNextEpisode(currentSlug: string) {
  const currentIndex = episodes.findIndex((episode) => episode.slug === currentSlug);
  if (currentIndex === -1) return undefined;
  return episodes[currentIndex + 1];
}
