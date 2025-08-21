'use client'

import React from 'react'
import Image from 'next/image'
import { useState } from 'react'
import getCookie from '@/app/utils/getCookie';
import JoinGuild from './JoinGuild';
export default function GuildHero() {
    const [guild, setGuild] = useState({});
    let user = {
        "user_id": getCookie("userId"),
    };

    fetch("http://localhost:80/API/guild.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json; charset=utf-8"
        },
        body: JSON.stringify(user)
    })
        .then(function (response) {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.json();
        })
        .then(function (data) {
            if (true) {
                console.log(data);
                setGuild(data)
            }
        })
        .catch(function (error) {
            console.error('Error fetching data:', error);
        });



return (
    <section className=' h-fit overflow-hidden relative bg-black'>
        <Image src={'/landingGuild.png'} unoptimized height={850} width={1300} alt='' className=' w-full max-h-[100vh] h-auto' />
        <h1 className=' absolute top-[10%] left-[10%] text-[4vw] font-bold text-black'>{guild !== 'you are not joining any guild' ? guild.NAME : <JoinGuild />}
            <h1 className='text-[2vw] font-light text-black'>Welcome to your guild!</h1>
        </h1>
        <h1 className='absolute top-[80%] left-1/2 -translate-x-1/2 text-[2vw] font-semibold text-white text-border-sm-black text-center'>{"Explore today's quests!"}
            <br />
            v
        </h1>
        <Image src={'/bottom1.png'} unoptimized height={30} width={1300} alt='' className='absolute bottom-[-5px] left-1/2 -translate-x-1/2  w-full max-h-[100vh] h-auto' />
    </section>
)
}
