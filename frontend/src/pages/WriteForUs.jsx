import ContentGuidelines from "../components/WriteForUs/ContentGuidelines";
import SubmissionAssistance from "../components/WriteForUs/SubmissionAssistance";
import SubmissionProcess from "../components/WriteForUs/SubmissionProcess";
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
      <SubmissionProcess />
      <SubmissionAssistance />
    </>
  );
}