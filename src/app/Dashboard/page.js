'use client'

import Lobby from "../components/Dashboard/Lobby/Lobby"
import Tasks from "../components/Dashboard/Tasks/Tasks"
import Projects from "../components/Dashboard/Tasks/Projects";
import { useState } from "react";
import BtmNav from "../components/BtmNav";

export default function Home() {
  const tasks = [
    {
      title: 'Complete JavaScript Project',
      description: 'Finish the coding project using JavaScript.',
      color: 'blue',
      img: '/optislogo.png',
      texture: '/texture1.png',
      isDone: false,
      difficulty: 'hard'
    },
    {
      title: 'Write Blog Post',
      description: 'Create a blog post about new technology trends.',
      color: 'green',
      img: '/map1.png',
      texture: '/texture2.png',
      isDone: true,
      difficulty: 'medium'
    },
    {
      title: 'Learn React Framework',
      description: 'Start learning React framework and build a basic project.',
      color: 'red',
      img: '/profile.png',
      texture: '/texture3.jpg',
      isDone: false,
      difficulty: 'easy'
    },
    {
      title: 'Programmation',
      description: 'ibusdam voluptatibus officia iste nostrum corporis tenetur repudiandae soluta facilis, praesentium aut aperiam dolore, dolor adipisci. Distinctio?',
      color: 'blue',
      img: '/pc.png',
      texture: '/texture2.png',
      isDone: false,
      difficulty: 'Easy'
    },
    {
      title: 'Sports',
      description: 'ibusdam voluptatibus officia iste nostrum corporis tenetur repudiandae soluta facilis, praesentium aut aperiam dolore, dolor adipisci. Distinctio?',
      color: 'red',
      img: '/sports.png',
      texture: '/texture2.png',
      isDone: true,
      difficulty: 'Medium'
    },
    {
      title: 'Programmation',
      description: 'ibusdam voluptatibus officia iste nostrum corporis tenetur repudiandae soluta facilis, praesentium aut aperiam dolore, dolor adipisci. Distinctio?',
      color: 'rgb(25,245,5)',
      img: '/pc.png',
      texture: '/texture5.png',
      isDone: true,
      difficulty: 'Easy'
    }
  ];

  const projects = [];

  // Function to generate a random integer within a range
  const getRandomInt = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  for (let i = 0; i < 10; i++) {
    const project = {
      title: `Project ${i + 1}`,
      description: `Description for Project ${i + 1}`,
      img: i % 3 === 0 ? '/sports.png' : i % 2 === 0 ? '/pc.png' : '/optislogo.png',
      texture: `/texture${getRandomInt(1, 5)}.png`,
      steps: [
        {
          isDone: true,
          content: `Step 1 for Project ${i + 1}`
        },
        {
          isDone: false,
          content: `Step 2 for Project ${i + 1}`
        },
        {
          isDone: false,
          content: `Step 3 for Project ${i + 1}`
        }
        // Add more steps as needed
      ],
      isDone: i % 2 === 0, // Set isDone randomly
      color: i % 2 === 0 ? 'blue' : 'red' // Set color based on condition
    };

    projects.push(project);
  }


  /*const projects = [
    {
      title: 'Project A',
      description: 'Description for Project A',
      img: '/optislogo.png',
      texture: '/texture1.png',
      isDone: false,
      color: 'green',
      steps: [
        {
          isDone: true,
          content: 'Step 1 for Project A'
        },
        {
          isDone: false,
          content: 'Step 2 for Project A'
        },
        {
          isDone: false,
          content: 'Step 3 for Project A'
        }
        // Add more steps as needed
      ]
    },
    {
      title: 'Project B',
      description: 'Description for Project B',
      img: '/sports.png',
      texture: '/texture2.png',
      isDone: true,
      color: 'blue',
      steps: [
        {
          isDone: true,
          content: 'Step 1 for Project B'
        },
        {
          isDone: true,
          content: 'Step 2 for Project B'
        },
        {
          isDone: true,
          content: 'Step 3 for Project B'
        }
        // Add more steps as needed
      ]
    },
    {
      title: 'Project C',
      description: 'Description for Project C',
      img: '/pc.png',
      texture: '/texture3.png',
      isDone: false,
      color: 'red',
      steps: [
        {
          isDone: false,
          content: 'Step 1 for Project C'
        },
        {
          isDone: true,
          content: 'Step 2 for Project C'
        }
        // Add more steps as needed
      ]
    }
    // Add more projects as needed
  ];*/

  const [Display, setDisplay] = useState(false)

  function displayTasks() {
    setDisplay(false)
  }

  function displayProjects() {
    setDisplay(true)
  }

  return (
    <>

      <section className=" h-full w-full">
        <Lobby />
      </section>
      <div className="w-full h-[100px] flex items-center justify-center" >
        <button onClick={displayTasks} className="relative overflow-hidden font-poppins font-normal  border border-customGreen text-customGreen hover:bg-gradient-to-r hover:from-customGreen hover:to-green-500 hover:text-white py-2 px-4 rounded-full transition duration-300 text-bold text-poppins m-5">
          Tasks
        </button>
        <button onClick={displayProjects} className="relative overflow-hidden font-poppins font-normal  border border-customGreen text-customGreen hover:bg-gradient-to-r hover:from-customGreen hover:to-green-500 hover:text-white py-2 px-4 rounded-full transition duration-300 text-bold text-poppins m-5">
          Projects
        </button>
      </div>
      <section className="h-fit pb-16">
        {Display ? <Projects projects={projects} /> : <Tasks tasks={tasks} />}

      </section>
      <BtmNav />
    </>

  )

}
