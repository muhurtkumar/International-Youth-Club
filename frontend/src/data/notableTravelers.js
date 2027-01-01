import ashneerAvatar from "../assets/who-travel-with-us/ashneer.avif";
import ashneerLeft from "../assets/who-travel-with-us/ashneer (1).avif";
import ashneerRight from "../assets/who-travel-with-us/ashneer (2).avif";
import ashneerVideo from "../assets/who-travel-with-us/main.mp4";
import lakshayAvatar from "../assets/who-travel-with-us/lakshay.avif";
import shibaniAvatar from "../assets/who-travel-with-us/shibani.avif";
import shibaniReel1 from "../assets/who-travel-with-us/main (1).mp4";
import shibaniReel2 from "../assets/who-travel-with-us/main (2).mp4";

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
    reelFrames: [
      {
        src: ashneerRight,
        alt: "Ashneer Grover riding a snowmobile in winter gear",
      },
      {
        src: ashneerLeft,
        alt: "Ashneer Grover standing with fellow traveler in the snow",
      },
    ],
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

export const youtubeCreators = [
  {
    id: "lakshay-chaudhary",
    name: "Lakshay Chaudhary",
    role: "Digital Creator & Storyteller",
    bio: "Lakshay Chaudhary is a leading Indian YouTuber and commentator known for his sharp wit, honest opinions, and relatable storytelling. With a powerful digital presence and a loyal Gen-Z audience, he has carved his own space in India's creator landscape.",
    handle: "@lakshayonly",
    instagramUrl: "https://www.instagram.com/lakshayonly/",
    avatar: lakshayAvatar,
    backdrop: lakshayAvatar,
    thumbnail: "/who-travel-with-us/lakshay-video.jpg",
    videoTitle: "Northern Lights (Aurora) in Murmansk, Russia",
    youtubeUrl: "https://www.youtube.com/results?search_query=Lakshay+Chaudhary+Northern+Lights+Murmansk+Russia",
    youtubeEmbedUrl: "",
    video: "",
  },
];

export const dualReelCreators = [
  {
    id: "shibani-bedi",
    name: "Shibani Bedi",
    role: "Actor & Content Creator",
    bio: "Shibani Bedi is a popular actor and digital creator celebrated for her versatile performances and iconic comedic characters. From viral sketches to OTT shows, she brings charm, humour, and depth to every role, making her one of the most loved faces in Indian entertainment today.",
    handle: "@shibani_bedi",
    instagramUrl: "https://www.instagram.com/shibani_bedi/",
    avatar: shibaniAvatar,
    backdrop: "/who-travel-with-us/shibani-avatar.jpg",
    reels: [
      {
        id: "shibani-reel-1",
        poster: "/who-travel-with-us/shibani-reel-1.jpg",
        alt: "Shibani Bedi reel frame on group trip",
        video: shibaniReel1,
      },
      {
        id: "shibani-reel-2",
        poster: "/who-travel-with-us/shibani-reel-2.jpg",
        alt: "Shibani Bedi Vietnam travel reel frame",
        video: shibaniReel2,
      },
    ],
  },
];