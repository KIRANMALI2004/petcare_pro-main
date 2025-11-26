import { EssentialCare } from '@/components/maine-coon/essential-care'
import { Hero } from '@/components/maine-coon/hero'
import { ParentNeeds } from '@/components/maine-coon/parent-needs'
import { QuickGuide } from '@/components/maine-coon/quick-guide'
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