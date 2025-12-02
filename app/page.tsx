"use client"

import CtaSection from '@/components/CtaSection'
import FeatureGridCardsSection from '@/components/FeatureGridCardsSection'
import FeatureShowcaseGridSection from '@/components/FeatureShowcaseGridSection'
import FeaturesSection from '@/components/FeaturesSection'
import FlexibilitySection from '@/components/FlexibilitySection'
import FooterSection from '@/components/FooterSection'
import HeroSection from '@/components/HeroSection'
import NavBarSection from '@/components/NavBarSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import React from 'react'

const page = () => {
  return (
    <div>
      <NavBarSection/>
      <HeroSection/>
      <FeaturesSection/>
      <FeatureShowcaseGridSection/>
      <FeatureGridCardsSection/>
      <FlexibilitySection/>
      <TestimonialsSection/>
      <CtaSection/>
      <FooterSection/>
    </div>
  )
}

export default page