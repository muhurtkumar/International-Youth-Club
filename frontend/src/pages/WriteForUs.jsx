import ContentGuidelines from "../components/WriteForUs/ContentGuidelines";
import WhatWeLookingFor from "../components/WriteForUs/WhatWeLookingFor";
import WhyContribute from "../components/WriteForUs/WhyContribute";
import WriteForUsHero from "../components/WriteForUs/WriteForUsHero";

export default function WriteForUs() {
  return (
    <>
      <WriteForUsHero />
      <WhyContribute />
      <ContentGuidelines />
      <WhatWeLookingFor />
    </>
  );
}