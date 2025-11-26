import { EssentialCare } from '@/components/golden/essential-care'
import { QuickGuide } from '@/components/golden/guide'
import { Hero } from '@/components/golden/hero'
import { ParentNeeds } from '@/components/golden/parent'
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