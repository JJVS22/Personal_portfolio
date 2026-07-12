import { useState } from 'react'
export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [darkMode, setDarkMode] = useState(true)
  const [expanded, setExpanded] = useState({});
  const toggleExpand = (index) => {
    setExpanded((prev) => ({ ...prev, [index]: !prev[index] }));
  };
  const projects = [
    {
      title: "Fire Extinguisher Robot",
      description:
        "Detect fire sources using thermal camera and put out fire with water pump. GPS is also installed to allow remote control of robot.",
      videoUrl: "https://youtu.be/SakZY4m0SwQ",
      Image: `/fire_robot.jpeg`
    },
    {
      title: "Loom-Smart Home System",
      description:
        `Adopted raspberry pi, sensors, AI to make a comprehensive smart home system.
         A raspberry pi act as brain with implementation of Gemini API to interact between users and slave raspberry pi.
         User can use voice or command line input to interact with brain pi.
        Brain pi receive order from user, send related signals to slave pi for different action, such as temperature checking, lighting adjustment etc.
        Within slave pi, there is also danger detection to ensure the safety of house owner, from flame, smoke detection to facial detection.
         The other 2 slave raspberry pi connected to sensors, such as humidity, temperature, pi cam and interact with brain pi.`,
      videoUrl: "https://youtu.be/oLqLQG0paQo",
      Image: `/smart_home.jpeg`
    },
    {
      title: "Personal Portfolio Website",
      description:
        "A portfolio website built with Vite, React, and Tailwind CSS to showcase my background, skills, and projects.",
      videoUrl: "https://youtu.be/D0SWowf5D5c",
    },
  ]
  const jobs = [
    {
      role: "Part-Time Basketball Coach",
      company: "ASG",
      period: "2023 - Now",
      work_description: "coach basketball skills, enhanced basketball IQ, stimulate thinking, interact with kids",
    },
    {
      role: "Part-Time IT support",
      company: "KS-Li CPA",
      period: "Now",
      work_description: "renew company computers, solve workers' IT problem",
    }
  ]
  return (




    <main className="min-h-screen bg-slate-100 text-slate-900">
      <div
        className={
          darkMode
            ? "min-h-screen bg-slate-950 text-slate-300"
            : "min-h-screen bg-slate-50 text-slate-900"
        }
      >
        {!sidebarOpen && (
          <button
            onClick={() => setSidebarOpen(true)}
            className={
              darkMode
                ? "fixed top-6 left-6 z-50 rounded-lg border border-slate-70f0 bg-slate-900 px-4 py-2 text-sm text-white shadow-lg hover:border-sky-400"
                : "fixed top-6 left-6 z-50 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 shadow-lg hover:border-sky-500"
            }
          >
            ☰ Menu
          </button>
        )}


        <aside
          className={
            sidebarOpen
              ? "fixed inset-y-0 left-0 flex w-60 flex-col border-r p-6 transition-transform duration-300 translate-x-0 " +
              (darkMode
                ? "border-slate-800 bg-slate-900"
                : "border-slate-300 bg-slate-100")
              : "fixed inset-y-0 left-0 flex w-60 flex-col border-r p-6 transition-transform duration-300 -translate-x-full " +
              (darkMode
                ? "border-slate-800 bg-slate-900"
                : "border-slate-300 bg-slate-300")
          }
        >
          <div className="flex items-center justify-between">
            <h2 className={darkMode ? "text-xl font-bold text-white" : "text-xl font-bold text-slate-900"}>
              Content
            </h2>
            <button
              onClick={() => setSidebarOpen(false)}
              className={
                darkMode
                  ? "flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-slate-400 hover:text-white"
                  : "flex h-8 w-8 items-center justify-center rounded-lg bg-slate-200 text-slate-600 hover:text-black"
              }
            >
              ✕
            </button>
          </div>

          <div
            className={
              darkMode
                ? "min-h-screen bg-slate-950 text-slate-400"
                : "min-h-screen bg-slate-50 text-slate-800"
            }
          >


            <nav className="mt-8 flex flex-col gap-4"></nav>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="mt-8 rounded-lg border px-4 py-2 text-left" className={
                darkMode
                  ? "fixed top-6 left-6 z-50 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-white shadow-lg hover:border-sky-400"
                  : "fixed top-6 left-6 z-50 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 shadow-lg hover:border-sky-500"
              }
            >
              {darkMode ? "☀️ Bright Mode" : "🌙 Dark Mode"}
            </button><br></br><br></br>
            
            <a href="#aboutme"
              className="mt-8 rounded-lg border px-4 py-2 text-left" className={
                darkMode
                  ? " rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-white shadow-lg hover:border-sky-400"
                  : " rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 shadow-lg hover:border-sky-500"
              } href="#aboutme">About Me</a> <br></br><br></br>
            <a href="#projects"
              className="mt-8 rounded-lg border px-4 py-2 text-left" className={
                darkMode
                  ? " rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-white shadow-lg hover:border-sky-400"
                  : " rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 shadow-lg hover:border-sky-500"
              } href="#project">Project Experience </a> <br></br><br></br>
            <a href="#job"
              className="mt-8 rounded-lg border px-4 py-2 text-left" className={
                darkMode
                  ? " rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-white shadow-lg hover:border-sky-400"
                  : " rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 shadow-lg hover:border-sky-500"
              } href="#job">Job Experience</a> <br></br><br></br>
            <a href="#contact"
              className="mt-8 rounded-lg border px-4 py-2 text-left" className={
                darkMode
                  ? " rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-white shadow-lg hover:border-sky-400"
                  : " rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 shadow-lg hover:border-sky-500"
              } href="#contact">Contact</a> <br></br><br></br>


          </div>
        </aside>




        <section className="max-w-5xl mx-auto px-6 py-16">
          <div className={
            darkMode
              ? "rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-lg text-slate-300 transition"
              : "rounded-2xl bg-gray-300 border border-slate-200 p-6 shadow-xl text-slate-700 transition"
          }>
            <div >
              <h1 className="text-sky-400 font-medium text-2xl" >Portfolio</h1>
              <h1 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">
                Your Name
              </h1>
              <p>
                I am Year 3 Computer Engineering student in HKU. Currently
                part-time basketball coach. Experienced various hardware-software
                projects, from smart home system, to sport app. Interested in backend.
                internet development and implementation onto hardware projects.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className={
                  darkMode
                    ? "rounded-full bg-slate-800 px-4 py-2 text-sm"
                    : "rounded-full bg-gray-300 px-4 py-2 text-sm text-black"
                }>
                  React
                </span>
                <span className={
                  darkMode
                    ? "rounded-full bg-slate-800 px-4 py-2 text-sm"
                    : "rounded-full bg-gray-300 px-4 py-2 text-sm text-black"
                }>
                  Vite
                </span>
                <span className={
                  darkMode
                    ? "rounded-full bg-slate-800 px-4 py-2 text-sm"
                    : "rounded-full bg-gray-300 px-4 py-2 text-sm text-black"
                }>
                  Tailwind CSS
                </span>
                <span className={
                  darkMode
                    ? "rounded-full bg-slate-800 px-4 py-2 text-sm"
                    : "rounded-full bg-gray-300 px-4 py-2 text-sm text-black"
                }>
                  Computer Engineering
                </span>
                <div className="flex justify-center">
                  <img
                    src="/1966.jpg"
                    className=""
                  />
                </div>
              </div>
            </div>


          </div>
        </section>


        <section id="aboutme" className="max-w-5xl mx-auto px-6 py-10">
          <div className={
            darkMode
              ? "rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-lg text-slate-300 transition"
              : "rounded-2xl bg-gray-300 border border-slate-200 p-6 shadow-xl text-slate-700 transition"
          }>
            <h2 className="text-2xl md:text-3xl font-semibold">About Me</h2>
            <p className={
              darkMode
                ? "rounded-2xl bg-slate-900 p-6 text-slate-300 transition"
                : "rounded-2xl bg-gray-300  p-6 text-slate-700 transition"
            }>
              I am currently studying computer science and working on academic and
              personal projects. My interests span both technical systems and cultural
              research, especially in areas related to language preservation,
              indigenous knowledge, and system design.
            </p>
          </div>
        </section>





        <section id="project" className="max-w-5xl mx-auto px-6 py-10">
          <h2 className="text-2xl md:text-3xl font-semibold">Project Experience</h2>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => (

              <div
                key={index}
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  darkMode
                    ? "rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-lg text-slate-300 transition hover:border-sky-800"
                    : "rounded-2xl bg-gray-300 border border-slate-200 p-6 shadow-xl text-slate-700 transition hover:border-sky-600"
                }
              >
                <p className="text-sky-600 text-sm font-medium">Project {index + 1}</p>
                <h3 className={darkMode ? "mt-2 text-xl font-semibold text-white" : "mt-2 text-xl font-semibold text-slate-900"}>
                  {project.title}
                </h3>

                <p
                  className={`${darkMode
                    ? "bg-slate-900 text-slate-300 transition"
                    : "bg-gray-300 text-slate-700 transition"
                    } ${expanded[index] ? "" : "line-clamp-3"}`}
                >
                  {project.description}
                </p>

                <button
                  onClick={() => toggleExpand(index)}
                  className="mt-1 block text-xs text-sky-600 hover:underline"
                >
                  {expanded[index] ? "Show less" : "[...] Read more"}e
                </button>
                <a
                  href={project.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-sky-600 underline"
                >
                  Watch project video
                </a>

                <img
                  src={project.Image}
                  alt={project.title}
                  className="w-full h-56 object-cover rounded-xl border border-slate-800"
                />
                <p className="mt-4 text-sky-400 underline"></p>
              </div>
            ))}
          </div>
        </section>


        <section id="job" className="max-w-5xl mx-auto px-6 py-10">

          <h2 className="text-2xl md:text-3xl font-semibold">Job Experience</h2>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {jobs.map((job, index) => (
              <article
                key={index}
                className={
                  darkMode
                    ? "rounded-2xl bg-black border border-slate-800 p-6 shadow-lg text-slate-300 transition"
                    : "rounded-2xl bg-gray-300 border border-slate-200 p-6 shadow-xl text-slate-900 transition"
                }
              >
                <p className="text-sky-400 text-sm font-medium">{job.period}</p>
                <h3 className="mt-2 text-xl font-semibold">{job.role}</h3>
                <p lassName={
                  darkMode
                    ? "rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-lg text-slate-300 transition"
                    : "rounded-2xl bg-white border border-slate-200 p-6 shadow-xl text-slate-700 transition"
                }>{job.company}</p>
                <p>{job.work_description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="max-w-5xl mx-auto px-6 py-10 pb-20">
          <h2 className="text-2xl md:text-3xl font-semibold">Contact</h2>
          <div className={
            darkMode
              ? "rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-lg text-slate-300 transition"
              : "rounded-2xl bg-gray-300 border border-slate-200 p-6 shadow-xl text-slate-700 transition"
          }>
            <a
              href="https://github.com/JJVS22"
              target="_blank"
              rel="noopener noreferrer">
              <div className="flex items-center gap-2">
                <span>
                  <img
                    src="/github.png"
                    className="w-5 h-5"
                  /></span>
                <span>github.com/jjvs22</span>
              </div>
            </a>

            <br></br>
            <a
              href="mailto:lombus268@gmail.com">
              <div className="flex items-center gap-2">
                <span>
                  <img
                    src="/gmail.png"
                    className="w-5 h-5"
                  /></span>
                <span>lombus268@gmail.com</span>
              </div>
            </a>
          </div>
        </section>
      </div>
    </main>
  )
}
