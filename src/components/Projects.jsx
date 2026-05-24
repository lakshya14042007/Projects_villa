import React from 'react';
import styles from "./Projects.module.css";

const Projects = () => {

  const projects=[
    {
        name:"Medicare++",
        desc:"MediCare+ is a responsive front-end web interface developed using HTML, CSS, and JavaScript to simulate a professional healthcare portal. The project features a structured, user-friendly layout that effectively displays medical services, specialist portfolios, and patient testimonials.",
        github:true,
        live:true,
        keys:["HTML","CSS","JavaScript"],
        githubLink:"https://github.com/lakshya14042007/HOSPITAL",
        livelink:"https://lakshya14042007.github.io/HOSPITAL/",
    },
    {
        name:"Movie Finder",
        desc:"A simple movie finder application built with HTML CSS JS and OMDB API. Allows users to search for movies and view details.",
        github:true,
        live:true,
        keys:["HTML","CSS","JavaScript","OMDB API"],
        githubLink:"https://github.com/lakshya14042007/Movie_Finder",
        livelink:"https://lakshya14042007.github.io/Movie_Finder/",
    },{
        name:"Weather App",
        desc:"A weather application that provides current weather information based on user location or search input. Built with HTML, CSS, JavaScript, and OpenWeatherMap API.",
        github:true,
        live:true,
        keys:["HTML","CSS","JavaScript","OpenWeatherMap API"],
        githubLink:"https://github.com/lakshya14042007/Weather_app",
        livelink:"https://lakshya14042007.github.io/Weather_app/",
    },{
        name:"news app",
        desc:"A news application that fetches and displays the latest news articles from various sources using the NewsAPI. Built with HTML, CSS, JavaScript, and NewsAPI.",
        github:true,
        live:true,
        keys:["HTML","CSS","JavaScript","NewsAPI"],
        githubLink:"https://github.com/lakshya14042007/News_App",
        livelink:"https://lakshya14042007.github.io/News_App/",
    },{
        name:"Aurasphere",
        desc:"Aurasphere is a responsive front-end web interface developed using HTML, CSS, and JavaScript to simulate a professional healthcare portal. The project features a structured, user-friendly layout that effectively displays medical services.",
        github:true,
        live:true,
        keys:["HTML","CSS","JavaScript"],
        githubLink:"https://github.com/lakshya14042007/Aurasphere",
        livelink:"https://lakshya14042007.github.io/Aurasphere/",
    },{
        name:"To-Do List",
        desc:"A simple to-do list application built with HTML, CSS, and JavaScript. Allows users to add, complete, and delete tasks.",
        github:true,
        live:true,
        keys:["HTML","CSS","JavaScript"],
        githubLink:"https://github.com/lakshya14042007/Tasker",
        livelink:"https://lakshya14042007.github.io/Tasker/",
    }
  ]

  
  return (
    <div className={styles.projects_container}>
    {
        projects.map((project)=>{
            return(
                <div key={project.name} className={styles['project-card']}>
                    <h3 className={styles['project-title']}>{project.name}</h3>
                    <p className={styles['project-desc']}>{project.desc}</p>
                    
                    <div className={styles['project-tags']}>
                    {
                        project.keys.map((key)=>{
                            return <span key={key} className={styles['tech-tag']}>{key}</span>
                        })
                    }
                    </div>
                    
                    <div className={styles['project-links']}>
                        {project.github && (
                          <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className={styles['project-link'] + ' ' + styles['github-link']}>
                            GitHub
                          </a>
                        )}
                        {project.live && (
                          <a href={project.livelink} target="_blank" rel="noopener noreferrer" className={styles['project-link'] + ' ' + styles['live-link']}>
                            Live Demo
                          </a>
                        )}
                    </div>
                </div>
            )
        })
    }
    </div>
  )
}

export default Projects