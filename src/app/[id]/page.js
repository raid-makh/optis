'use client'

import Lobby from "../components/Dashboard/Lobby/Lobby"
import Tasks from "../components/Dashboard/Tasks/Tasks"
import Projects from "../components/Dashboard/Tasks/Projects";
import { useState, useEffect } from "react";
import BtmNav from "../components/BtmNav";
import ProjectForm from "../components/Forms/ProjectForm";
import Motivation from "../components/Dashboard/Motivation";
import TaskCard from "../components/Dashboard/Tasks/TaskCard";

export default function Home({ params }) {
  const [Data, setData] = useState(null);
  const [TasksArr, setTasksArr] = useState(null);
  const [ProjArr, setProjArr] = useState(null);

  const { id } = params

  useEffect(() => {
    let user = {
      "userId": id
    }
    fetch("http://localhost:80/API/userDatabyId.php", {
      "method": "POST",
      "headers": {
        "Content-Type": "application/json; charset=utf-8"
      },
      "body": JSON.stringify(user)
    }).then(function (response) {
      return response.json();
    }).then(function (data) {
      setData(data);
    })


    fetch("http://localhost:80/API/tasks.php", {
      "method": "POST",
      "headers": {
        "Content-Type": "application/json; charset=utf-8"
      },
      "body": JSON.stringify(user)
    }).then(function (response) {
      return response.json();
    }).then((data) => {
      setTasksArr(data);
    })
    
    fetch("http://localhost:80/API/projects.php", {
      "method": "POST",
      "headers": {
        "Content-Type": "application/json; charset=utf-8"
      },
      "body": JSON.stringify(user)
    }).then(function (response) {
      return response.json();
    }).then(function (data) {
      console.log(data);
      setProjArr(data);
    })

  }, [id])





  const tasks1 = [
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

  const projects2 = [
    {
      title: "Design a new website for a local bakery",
      description: "The bakery wants a modern and user-friendly website to showcase their baked goods and attract new customers.",
      img: "/pc.png",
      steps: [
        { content: "Create mockups and wireframes", isDone: true },
        { content: "Develop the website using WordPress", isDone: false },
        { content: "Add content and images", isDone: false },
        { content: "Test and launch the website", isDone: false },
      ],
      isDone: false,
      color: "#ffe5b4",
      dueDate: "2023-12-15",
    },
    {
      title: "Write a mobile app for a fitness tracker",
      description: "The app will track steps, calories burned, and other fitness data.",
      img: "/optislogo.png",
      steps: [
        { content: "Define the app's features and functionality", isDone: true },
        { content: "Design the user interface", isDone: false },
        { content: "Develop the app using React Native", isDone: false },
        { content: "Test and launch the app", isDone: false },
      ],
      isDone: false,
      color: "#a0d5ef",
      dueDate: "2023-10-20",
    },
    {
      title: "Create a marketing campaign for a new product launch",
      description: "The campaign will include social media advertising, email marketing, and influencer outreach.",
      img: "/sports.png",
      steps: [
        { content: "Develop a creative brief", isDone: true },
        { content: "Design marketing materials", isDone: true },
        { content: "Execute the marketing campaign", isDone: true },
        { content: "Track and analyze results", isDone: false },
      ],
      isDone: true,
      color: "#4a954a",
      dueDate: "2023-08-01",
    },
    {
      title: "Write a research paper on artificial intelligence",
      description: "The paper will explore the latest advancements in AI and its potential impact on society.",
      steps: [
        { content: "Research relevant academic articles and books", isDone: true },
        { content: "Write an outline of the paper", isDone: false },
        { content: "Develop a thesis statement", isDone: false },
        { content: "Write the body of the paper", isDone: false },
        { content: "Edit and revise the paper", isDone: false },
      ],
      isDone: true,
      color: "#d54a95",
      dueDate: "No Due Date",
    },
    {
      title: "Organize a community event for a local charity",
      description: "The event will raise awareness for the charity and collect donations.",
      steps: [
        { content: "Choose a date and location for the event", isDone: true },
        { content: "Develop a budget for the event", isDone: false },
        { content: "Advertise the event", isDone: false },
        { content: "Plan activities for the event", isDone: false },
        { content: "Collect donations", isDone: false },
      ],
      isDone: false,
      color: "#a5d54a",
      dueDate: "2023-11-04"
    }
  ]

  return (
    <>

      <section className=" h-full w-full">
        {Data ? <Lobby Data={Data} /> : 'Loading...'}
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
        {Display ? (
          ProjArr ? (
            <Projects projects={ProjArr} />
          ) : (
            'Loading...'
          )
        ) : (
          TasksArr ? (
            <Tasks tasks={TasksArr} />
          ) : (
            'Loading...'
          ))
        }
      </section>




      <Motivation />
      <BtmNav />
    </>

  )

}

