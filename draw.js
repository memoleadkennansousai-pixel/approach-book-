const canvas=document.getElementById("draw")
const ctx=canvas.getContext("2d")

let drawing=false
let color="red"

function resizeCanvas(){

canvas.width=window.innerWidth
canvas.height=window.innerHeight

}

resizeCanvas()

window.addEventListener("resize",resizeCanvas)

function setColor(c){
color=c
}

function clearDraw(){
ctx.clearRect(0,0,canvas.width,canvas.height)
}

/* -------- PC マウス -------- */

canvas.addEventListener("mousedown",e=>{
drawing=true
ctx.beginPath()
ctx.moveTo(e.clientX,e.clientY)
})

canvas.addEventListener("mousemove",e=>{

if(!drawing) return

ctx.lineWidth=6
ctx.lineCap="round"
ctx.strokeStyle=color

ctx.lineTo(e.clientX,e.clientY)
ctx.stroke()

})

canvas.addEventListener("mouseup",()=>{
drawing=false
})

/* -------- タッチ -------- */

canvas.addEventListener("touchstart",e=>{

e.preventDefault()

drawing=true

let t=e.touches[0]

ctx.beginPath()
ctx.moveTo(t.clientX,t.clientY)

})

canvas.addEventListener("touchmove",e=>{

if(!drawing) return

e.preventDefault()

let t=e.touches[0]

ctx.lineWidth=6
ctx.lineCap="round"
ctx.strokeStyle=color

ctx.lineTo(t.clientX,t.clientY)
ctx.stroke()

})

canvas.addEventListener("touchend",()=>{
drawing=false
})
