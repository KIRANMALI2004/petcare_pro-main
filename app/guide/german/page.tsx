import { EssentialCare } from '@/components/german-shepherd/essential-care'
import { Hero } from '@/components/german-shepherd/hero'
import { ParentNeeds } from '@/components/german-shepherd/parent-needs'
import { QuickGuide } from '@/components/german-shepherd/quick-guide'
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