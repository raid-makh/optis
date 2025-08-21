import React from 'react'
import QuestCard from './QuestCard'
export default function DailyQuests() {
  return (
    <section className='w-full h-fit flex items-center justify-center flex-col'>
        <h1 className=' font-bold text-[7vw]'>Daily Tasks</h1>
        <section className='task-auto-grid w-full pb-28 bg-slate-100 pt-7'>
          <QuestCard title={'Test Quest'} desc={'Lorem ipsum, dolor tenetur ratione ab blanditiis hic ducimus a archiciunt? Accusantium, iste asperiores.'} diff={'easy'} count={200}/>
          <QuestCard title={'Test Quest'} desc={'Lorem ipsum, dolor tenetur ratione ab blanditiis hic ducimus a archiciunt? Accusantium, iste asperiores.'} diff={'easy'} count={200}/>
          <QuestCard title={'Test Quest'} desc={'Lorem ipsum, dolor tenetur ratione ab blanditiis hic ducimus a archiciunt? Accusantium, iste asperiores.'} diff={'easy'} count={200}/>
          <QuestCard title={'Test Quest'} desc={'Lorem ipsum, dolor tenetur ratione ab blanditiis hic ducimus a archiciunt? Accusantium, iste asperiores.'} diff={'easy'} count={200}/>
          <QuestCard title={'Test Quest'} desc={'Lorem ipsum, dolor tenetur ratione ab blanditiis hic ducimus a archiciunt? Accusantium, iste asperiores.'} diff={'easy'} count={200}/>
          <QuestCard title={'Test Quest'} desc={'Lorem ipsum, dolor tenetur ratione ab blanditiis hic ducimus a archiciunt? Accusantium, iste asperiores.'} diff={'easy'} count={200}/>
        </section>
    </section>
  )
}
