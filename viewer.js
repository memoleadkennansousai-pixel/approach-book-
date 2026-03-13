let images=[]
let index=0
let dragIndex=null
let sortMode=false
let currentPath=""

function startViewer(path){

currentPath=path
images=[]

for(let i=1;i<100;i++){

images.push(path+i+".jpg")

}

let saved=localStorage.getItem(path)

if(saved){

images=JSON.parse(saved)

}

index=0

document.getElementById("viewer").style.display="block"

resizeCanvas()

showImage()

}

function showImage(){

let img=document.getElementById("image")

img.src=images[index]

img.draggable=sortMode

img.ondragstart=dragStart
img.ondragover=dragOver
img.ondrop=dragDrop

}

function next(){

index++

if(index>=images.length) index=images.length-1

showImage()

}

function prev(){

if(index>0) index--

showImage()

}

let startX=0

document.addEventListener("touchstart",e=>{
startX=e.touches[0].clientX
})

document.addEventListener("touchend",e=>{

let endX=e.changedTouches[0].clientX

if(startX-endX>50) next()

if(endX-startX>50) prev()

})

function toggleSort(){

sortMode=!sortMode

if(sortMode){

alert("並び替えモード\n画像をドラッグで順番変更")

}else{

localStorage.setItem(currentPath,JSON.stringify(images))

alert("並び順保存しました")

}

}

function dragStart(e){

dragIndex=index

}

function dragOver(e){

e.preventDefault()

}

function dragDrop(e){

let target=index

let temp=images[dragIndex]

images.splice(dragIndex,1)

images.splice(target,0,temp)

showImage()

}

function closeViewer(){

document.getElementById("viewer").style.display="none"

}

function resizeCanvas(){

let canvas=document.getElementById("draw")

canvas.width=window.innerWidth
canvas.height=window.innerHeight

}

