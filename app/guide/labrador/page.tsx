import { EssentialCare } from '@/components/labrador/essential-care'
import { Hero } from '@/components/labrador/hero'
import { ParentNeeds } from '@/components/labrador/parent-needs'
import { QuickGuide } from '@/components/labrador/quick-guide'
import React from 'react'

const page = () => {
  return (
    <div>
      <Hero/>
              <EssentialCare/>
              <ParentNeeds/>
              <QuickGuide/>
    </div>
  )
}

export default page