import getCookie from '@/app/utils/getCookie';
import { useState } from 'react'
export default function JoinGuild() {
    // Replace with the actual URL of your PHP endpoint
    const [guilds, setGuild] = useState(null)

    // Make a fetch request to get all data from the guild table
    fetch("http://localhost:80/API/getAllGuilds.php", {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    })
        .then(response => response.json())
        .then(data => {
            // Handle the JSON response here
            setGuild(data)
        })
        .catch(error => {
            console.error('Error:', error);
        });

    const id = getCookie('userId');

    return (
        <div className='w-full h-full fixed top-0 left-0 bg-white flex flex-col items-center justify-center z-[10000]'>
            <div>
                <h1>Join Guild!</h1>
            </div>
            <div className='wfull flex flex-col items-center justify-center'>
                {
                    guilds && guilds.map((guild) => (
                        <div key={guild.GUILD_ID} className='w-[100%] flex flex-row items-center justify-between my-7'>
                            <h1 className='font-poppins text-lg max-w-[300px]'>
                                <div>
                                    {guild.NAME}
                                </div>
                                {guild.DESCRIPTION}
                            </h1>
                            <button className='font-poppins text-lg bg-customGreen text-white py-3 text-center rounded-full p-2' onClick={() => {
                                const info = {
                                    "USER_ID": id,
                                    "GUILD_ID": guild.GUILD_ID
                                }
                                fetch(`http://localhost:80/API/JoinGuild.php`, {
                                    method: 'POST',
                                    headers: {
                                        'Content-Type': 'application/json',
                                    },
                                    body: JSON.stringify(info),
                                })
                                    .then(response => response.json())
                                    .then(data => {
                                        // Handle the JSON response here
                                        console.log(data);

                                        // Example: Display the join status
                                        console.log(data);
                                    })
                                    .catch(error => {
                                        console.error('Error:', error);
                                    });

                            }}>Join</button>
                        </div>
                    ))
                }

            </div>


        </div>
    )
}
