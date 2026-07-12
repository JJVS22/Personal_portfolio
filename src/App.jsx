export default function App() {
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
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="max-w-5xl mx-auto px-6 py-16"> //section_1 general description
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h1 className="text-sky-400 font-medium text-2xl" >Portfolio</h1>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">
              Your Name
            </h1>
            <p className="mt-5 text-lg text-slate-300 leading-8">
              I am Year 3 Computer Engineering student in HKU. Currently
              part-time basketball coach. Experienced various hardware-software
              projects, from smart home system, to sport app. Interested in backend.
              internet development and implementation onto hardware projects.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full bg-slate-800 px-4 py-2 text-sm">
                React
              </span>
              <span className="rounded-full bg-slate-800 px-4 py-2 text-sm">
                Vite
              </span>
              <span className="rounded-full bg-slate-800 px-4 py-2 text-sm">
                Tailwind CSS
              </span>
              <span className="rounded-full bg-slate-800 px-4 py-2 text-sm">
                Computer Engineering
              </span>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src="/1966.jpg"
              className="w-72 h-72 rounded-3xl object-cover border border-slate-700 shadow-lg"
            />
          </div>
        </div>
      </section>


      <section className="max-w-5xl mx-auto px-6 py-10"> //section_2 about me part
        <h2 className="text-2xl md:text-3xl font-semibold">About Me</h2>
        <p className="mt-4 text-slate-300 leading-8">
          I am currently studying computer science and working on academic and
          personal projects. My interests span both technical systems and cultural
          research, especially in areas related to language preservation,
          indigenous knowledge, and system design.
        </p>
      </section>





      <section className="max-w-5xl mx-auto px-6 py-10"> //section_3 project experience part
        <h2 className="text-2xl md:text-3xl font-semibold">Project Experience</h2>

        <div className="mt-6 grid gap-6">
          {projects.map((project, index) => (

            <a
              key={index}
              href={project.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-lg hover:border-sky-400 hover:-translate-y-1 transition"
            >
              <p className="text-sky-400 text-sm font-medium">Project {index + 1}</p>
              <h3 className="mt-2 text-xl font-semibold">{project.title}</h3>

              <p className="mt-3 text-slate-300 leading-7">{project.description}</p>
              <img
                src={project.Image}
                alt={project.title}
                className="w-full h-56 object-cover rounded-xl border border-slate-800"
              />
              <p className="mt-4 text-sky-400 underline"></p>
            </a>
          ))}
        </div>
      </section>


      <section className="max-w-5xl mx-auto px-6 py-10">
          <h2 className="text-2xl md:text-3xl font-semibold">Job Experience</h2>

          <div className="mt-6 grid gap-6">
            {jobs.map((job, index) => (
              <article
                key={index}
                className="rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-lg"
              >
                <p className="text-sky-400 text-sm font-medium">{job.period}</p>
                <h3 className="mt-2 text-xl font-semibold">{job.role}</h3>
                <p className="mt-1 text-slate-400">{job.company}</p>
                <p className="mt-3 text-slate-300 leading-7">{job.work_description}</p>
              </article>
            ))}
          </div>
        </section>
    </main>
  )
}