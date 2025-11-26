import { EssentialCare } from '@/components/british-shorthair/essential-care'
import { Hero } from '@/components/british-shorthair/hero'
import { ParentNeeds } from '@/components/british-shorthair/parent-needs'
import { QuickGuide } from '@/components/british-shorthair/quick-guide'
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