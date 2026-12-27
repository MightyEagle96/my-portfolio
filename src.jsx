import portrait from "./dubem.webp"
import {createRoot} from 'react-dom/client'
import {useState,useRef,useEffect} from 'react'
import {Menu,X,ArrowUpRight,ArrowRight,UserRound,FileText,BriefcaseBusiness,Layers,Landmark,Users,Plus,Printer,Monitor,Server,Cloud,Database} from 'lucide-react'
import '@fontsource-variable/manrope'
import Globe from './Globe'
import './style.css'

const links=['Home','About','Value','Projects','Expertise','Experience']
const strengths=[
 [Users,'Systems analysis','I map how people work, where decisions happen and what slows teams down. I use that understanding to define what the software needs to do and who needs access.'],
 [Layers,'Full-stack engineering','I design interfaces, APIs and data models together so that the rules users see on screen match how the system validates and stores their data.'],
 [Database,'Data quality and automation','I build workflows that process large volumes of data, flag inconsistencies and route exceptions for review. That helps teams focus on the cases that need their judgment.'],
 [Cloud,'Resilient infrastructure','I design for interruptions in connectivity and plan how services recover and synchronize data. I weigh reliability, operating costs and the team’s capacity to maintain the system.']
]
const projects=[
 ['INEC Recruitment Examination','Recruitment','The recruitment exercise involved about one million applicants and 50,000 shortlisted candidates. My work covered bulk data validation, examination cards, QR code accreditation and dashboards for tracking card printing.'],
 ['Clinical Examination System (CAOSCE)','Healthcare','How do you run practical assessments when connectivity is unreliable? Local examination agents handle sessions at the centre and synchronize with cloud services. Examiners and candidates have separate portals.'],
 ['JAMB Test','Infrastructure','Network health and asset dashboards give administrators a shared view of institutional equipment. I also worked on database administration and the move to self-hosted infrastructure.'],
 ['Enterprise Infrastructure Migration','Cloud engineering','I helped move applications from managed cloud services to local Ubuntu virtual machines. My work included configuring Nginx, deploying MongoDB and Redis, and managing Node.js processes with PM2.'],
 ['JAMB Policy Meeting Portal','Governance','The portal centralizes meeting information so administrators can manage policy meeting operations in one place.'],
 ['Attendance Management','Operations','Digital attendance records give administrators a way to monitor participation and prepare reports without repetitive manual entry.'],
 ['NMCN Examination Management','Healthcare','The systems synchronize candidate records and coordinate examiner postings across programmes and examination centres.'],
 ['HRORBN Learning Management','Education','The platform supports computer-based exams and mandatory continuing professional development for health records officers.'],
 ['NSCDC Complaints and Resolution','Public service','The system tracks complaints from submission through resolution, giving staff a record of each case.'],
 ['FCSC Promotion Exercise','Public service','I worked on data processing and verification for the Federal Civil Service Commission’s promotion exercise.'],
 ['Payment Schedule Automation','Finance','Automated generation of schedules and payment advice reduces repetitive preparation work for administrative teams.']
]
const skills=[[Monitor,'Frontend','React, TypeScript, Next.js, Vite, Tailwind CSS'],[Server,'Backend','Node.js, Express, NestJS, REST APIs, WebSockets'],[Database,'Data & automation','MongoDB, Redis, ExcelJS, Puppeteer'],[Cloud,'Cloud & operations','Linux, Docker, Nginx, PM2, Git']]
const experience='At the Joint Admissions and Matriculation Board (JAMB), I develop and support examination systems, automate administrative processes and manage application deployments and databases.'
const education='MSc in Information Technology · BEng in Computer Engineering · Node.js and React training at Koenig Solutions'
function App(){
 const [menu,toggle]=useState(false),[active,set]=useState('Home'),[all,show]=useState(false)
 const resume=useRef()
 useEffect(()=>{
  function update(){set(window.innerHeight+scrollY>=document.documentElement.scrollHeight-2?'Experience':links.filter(id=>document.getElementById(id).getBoundingClientRect().top<=140).pop()||'Home')}
  update();window.addEventListener('scroll',update)
  return ()=>window.removeEventListener('scroll',update)
 },[])
 return <>
 <header><div className="wrap bar">
 <a href="#Home" className="logo" onClick={()=>toggle(false)}><svg viewBox="0 0 48 40" width="43" fill="currentColor"><path d="M0 2l19 6 6 10 6-10 17-6-12 14-6 1-10 20-4-9 4-7-10-4zM6 18l12 4-3 5zM23 12l-2-9h9l3 3-5 1-3 7z"/></svg>Mighty Eagle</a>
 <nav className={menu?'open':''}>{links.map(id=><a key={id} href={'#'+id} className={active===id?'active':''} onClick={()=>toggle(false)}>{id}</a>)}</nav>
 <button className="outline" onClick={()=>{toggle(false);resume.current.showModal()}}><FileText size={17}/>Résumé<ArrowUpRight size={16}/></button>
 <button aria-label="Toggle navigation" aria-expanded={menu} className="menu" onClick={()=>toggle(!menu)}>{menu?<X/>:<Menu/>}</button>
 </div></header>
 <main className="wrap">
 <section id="Home">
 <div className="hero">
 <div><small>Hi, I’m</small>
 <h1>Dubem Eagle<br/>Ikechukwu<b>.</b></h1>
 <strong>Software Engineer <i/> Cloud Engineer</strong>
 <p>I turn complex workflows into software that’s easy to use and built to scale. I design the APIs, build the interfaces and manage the cloud infrastructure behind them.</p>
 <div className="actions"><a href="#Projects">View projects <ArrowRight size={19}/></a><a href="#About"><UserRound size={18}/>About me</a></div></div>
 <Globe/>
 </div>
 <div className="stats">{[[BriefcaseBusiness,'7+','Years of experience'],[Layers,'11','Selected projects'],[Landmark,'6','Institutions served'],[Users,'~1M','INEC applicants']].map(([Icon,num,label])=><div key={label}><Icon/><div><strong>{num}</strong>{label}</div></div>)}</div>
 </section>
 <section id="About"><div><small>About me</small><h2>Beyond the code<b>.</b></h2><p>I’m Dubem, also known as Mighty Eagle. I started with computer engineering and went on to study information technology. What keeps me building is a simple question. Where could a better system make someone’s work easier?</p><p>I’ve worked on consulting teams serving education and healthcare organizations, electoral bodies and research agencies.</p><p>Alongside my work at Mighty Eagle Tech Ltd, I speak about leadership and personal growth, and serve through music ministry.</p></div><div className="portrait"><img src={portrait} alt="Dubem Eagle Ikechukwu" width="960" height="1440" loading="lazy" /></div></section>
 <section id="Value">
  <small>Core competencies</small>
  <h2>What I bring to the table<b>.</b></h2>
  <div className="grid strengths">
   {strengths.map(([Icon,title,description])=>(
    <article key={title}>
     <Icon aria-hidden="true"/>
     <h3>{title}</h3>
     <p>{description}</p>
    </article>
   ))}
  </div>
 </section>
 <section id="Projects"><small>Portfolio</small><h2>Selected projects<b>.</b></h2>
 {projects.slice(0,all?projects.length:4).map(([name,type,desc],index)=><details key={name}><summary><b>{String(index+1).padStart(2,'0')}</b>{name}<span>{type}</span><Plus/></summary><p>{desc}</p></details>)}
 <button className="outline more" onClick={()=>show(!all)}>{all?'Show fewer':'Show all 11 projects'}</button></section>
 <section id="Expertise"><small>Expertise</small><h2>My toolkit<b>.</b></h2><div className="grid">{skills.map(([Icon,title,list])=><article key={title}><Icon/><h3>{title}</h3><p>{list}</p></article>)}</div></section>
 <section id="Experience"><small>Experience</small><h2>Institutional technology<b>.</b></h2><p>{experience}</p><h3>Education & training</h3><p>{education}</p></section>
 <footer>© Mighty Eagle <a href="#Home">Back to top ↑</a></footer>
 </main>
 <dialog ref={resume} aria-label="Résumé"><button aria-label="Close" onClick={()=>resume.current.close()}><X/></button><h2>Dubem Eagle Ikechukwu</h2>Software & Cloud Engineer · 7+ years
 <h3>Experience</h3><p>{experience}</p><h3>Project highlights</h3>{projects.slice(0,3).map(([name,,desc])=><p key={name}><strong>{name}. </strong>{desc}</p>)}<h3>Technical skills</h3>{skills.map(([,title,list])=><div key={title}>{list}</div>)}<h3>Education</h3><p>{education}</p><button className="outline" onClick={()=>window.print()}><Printer size={18}/>Print / Save PDF</button></dialog>
 </>
}
createRoot(document.getElementById('root')).render(<App/>)
