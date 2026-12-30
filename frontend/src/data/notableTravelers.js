import ashneerAvatar from "../assets/who-travel-with-us/ashneer.avif";
import ashneerLeft from "../assets/who-travel-with-us/ashneer (1).avif";
import ashneerRight from "../assets/who-travel-with-us/ashneer (2).avif";
import ashneerVideo from "../assets/who-travel-with-us/main.mp4";

export const notableTravelers = [
  {
    id: "ashneer-grover",
    name: "Ashneer Grover",
    role: "Entrepreneur & Author",
    bio: "Co-founder of BharatPe and one of India's most recognized entrepreneurial voices, Ashneer Grover is known for his sharp business acumen and straightforward leadership style. A bestselling author and a cultural figure in the Indian startup ecosystem, he continues to inspire young founders.",
    handle: "@ashneer.grover",
    instagramUrl: "https://www.instagram.com/ashneer.grover/",
    avatar: ashneerAvatar,
    initials: "AG",
    backdrop: ashneerAvatar,
    reelVideo: ashneerVideo,
    reelPoster: ashneerAvatar,
    leftPhoto: {
      src: ashneerLeft,
      alt: "Ashneer Grover riding a snowmobile in winter gear",
    },
    rightPhoto: {
      src: ashneerRight,
      alt: "Ashneer Grover standing with fellow traveler in the snow",
    },
  },
];