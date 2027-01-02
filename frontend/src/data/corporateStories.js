import c2c1 from "../assets/who-travel-with-us/ashneer (1).avif";
import c2c2 from "../assets/who-travel-with-us/ashneer (2).avif";
import c2c3 from "../assets/who-travel-with-us/ashneer (1).avif";
import c2cLogo from "../assets/who-travel-with-us/shibani.avif";
import loretoImg from "../assets/who-travel-with-us/shibani.avif";
import loretoLogo from "../assets/who-travel-with-us/ashneer (2).avif";
import trackierImg from "../assets/who-travel-with-us/ashneer (1).avif";
import trackierLogo from "../assets/who-travel-with-us/ashneer (2).avif";

export const featuredStory = {
  id: "click2commission",
  name: "Click2Commission",
  initials: "C2C",
  logo: c2cLogo,
  location: "Bir & Dharamshala",
  groupSize: "65 team members",
  description:
    "A Foundation Day celebration across the Himalayan foothills — team-building, curated experiences, and moments the team still talks about.",
  images: [
    { src: c2c1, alt: "Click2Commission team in Bir" },
    { src: c2c2, alt: "Click2Commission sunset group photo" },
    { src: c2c3, alt: "Click2Commission Foundation Day celebration" },
  ],
};

export const secondaryStories = [
  {
    id: "loreto-convent-school",
    name: "Loreto Convent School",
    initials: "LCS",
    logo: loretoLogo, // leave "" if you don't have a logo file
    location: "Dharamshala & Amritsar",
    groupSize: "65 students",
    description:
      "An educational journey for 65 students — balancing discovery, learning, and safety across two iconic destinations in Northern India.",
    image: loretoImg,
    imageAlt:
      "Loreto Convent School students on their trip in Dharamshala and Amritsar",
  },
  {
    id: "trackier",
    name: "Trackier",
    initials: "TR",
    logo: trackierLogo, // leave "" if you don't have a logo file
    location: "Oman",
    groupSize: "24 professionals",
    description:
      "A corporate offsite for 24 professionals — team bonding, desert exploration, and seamless logistics in the Arabian Peninsula.",
    image: trackierImg,
    imageAlt: "Trackier team during their corporate offsite in Oman",
  },
];