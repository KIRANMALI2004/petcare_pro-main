import { EssentialCare } from '@/components/persian-cat/essential-care'
import { Hero } from '@/components/persian-cat/hero'
import { ParentNeeds } from '@/components/persian-cat/parent-needs'
import { QuickGuide } from '@/components/persian-cat/quick-guide'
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