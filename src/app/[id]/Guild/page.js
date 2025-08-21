import React from 'react'
import GuildHero from '@/app/components/guild/GuildHero'
import DailyQuests from '@/app/components/guild/DailyQuests'
import BtmNav from '@/app/components/BtmNav'
export default function page() {
  
  return (
    <>
        <GuildHero />
        <DailyQuests />
        <BtmNav />
    </>
  )
}
