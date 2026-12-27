import {useRef,useEffect} from 'react'
import {SiReact,SiDocker,SiMongodb,SiNodedotjs,SiTypescript} from 'react-icons/si'
import {Cloud} from 'lucide-react'

export default function Globe(){
 const canvas=useRef()
 useEffect(()=>{
  const c=canvas.current,ctx=c.getContext('2d')
  ctx.scale(2,2)
  ctx.translate(310,310)
  let seed=72
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  const dot=(x,y,r,a,color='66,247,195')=>{
   ctx.fillStyle='rgba('+color+','+a+')'
   ctx.beginPath()
   ctx.arc(x,y,r,0,Math.PI*2)
   ctx.fill()
  }
  for(let i=0;i<950;i++)dot(rand()*610-305,rand()*590-295,rand()*1.35,rand()*.55)
  for(let j=0;j<3;j++){
   ctx.strokeStyle='#54ffd04a'
   ctx.lineWidth=.85
   ctx.beginPath()
   ctx.ellipse(0,0,293,105+j*18,-.5+j*Math.PI/3,0,7)
   ctx.stroke()
  }
  for(let i=0;i<174;i++){
   let lat=Math.PI*(i/174-.5), n=Math.round(222*Math.cos(lat))
   for(let j=0;j<n;j++){
    let t=j*2*Math.PI/n+.42*Math.sin(4*lat)+lat
    let x=Math.cos(lat)*Math.cos(t),y=Math.sin(lat),z=Math.cos(lat)*Math.sin(t)
    let wave=Math.sin(7*x+4*y+3*z+2*Math.cos(4*y-2*x))
    let r=192+wave*6+3*Math.sin(12*y+6*z)
    let a=(z<0?.11:.53+.34*wave+.14*rand())+.35*(1-Math.abs(z))**4
    dot((x*.86-y*.51)*r,(y*.86+x*.51)*r,.75+a*.68,a,wave>.65?'99,255,206':'12,214,175')
   }
  }
  for(const [x,y] of [[-253,145],[218,-183],[64,259],[-90,-224],[262,31],[-182,-80],[155,121]]){
   ctx.shadowBlur=15;ctx.shadowColor='#00ffba'
   dot(x,y,5,1);dot(x,y,3,1,'215,255,242')
   ctx.shadowBlur=0
  }
 },[])
 return <div className="globe" onPointerMove={e=>{const rect=e.currentTarget.getBoundingClientRect();canvas.current.style.transform="rotate("+((e.clientX-rect.left)/rect.width*16-8)+"deg)"}} onPointerLeave={()=>canvas.current.style.transform=""} aria-hidden="true"><canvas width="1240" height="1240" ref={canvas}/>
 {[[SiReact,19,22,'#5adcfb'],[Cloud,74,12,'#54edbd'],[SiNodedotjs,92,44,'#82d856'],[SiDocker,80,79,'#39abff'],[SiMongodb,30,87,'#52cd72'],[SiTypescript,8,59,'#418fe3']].map(([Icon,x,y,color])=><span key={x} style={{left:x+'%',top:y+'%',color}}><Icon/></span>)}</div>
}
