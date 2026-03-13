let historyStack=[]

let branch
let category
let item
let price=null

function setTitle(t){
document.getElementById("title").innerText=t
}

function render(list,callback){

let screen=document.getElementById("screen")

screen.innerHTML=""

list.forEach(name=>{

let div=document.createElement("div")

div.className="card"

div.innerText=name

div.onclick=()=>callback(name)

screen.appendChild(div)

})

}

function home(){

historyStack=[]

setTitle("支店選択")

render(Object.keys(DATA),selectBranch)

}

function goHome(){

home()

}

function selectBranch(b){

branch=b

historyStack.push(home)

render(["葬儀","料理","会葬品"],selectCategory)

setTitle(b)

}

function selectCategory(c){

category=c

historyStack.push(()=>selectBranch(branch))

render(DATA[branch][c],selectItem)

setTitle(c)

}

function selectItem(i){

item=i

price=null

historyStack.push(()=>selectCategory(category))

setTitle(i)

if(category==="会葬品" && ["和香園","国際経営","ピジョンフラワー"].includes(i)){

render(PRICE,selectPrice)

}else{

openCatalog()

}

}

function selectPrice(p){

price=p

historyStack.push(()=>selectItem(item))

openCatalog()

}

function openCatalog(){

let path="catalog/"+branch+"/"+category+"/"+item+"/"

if(price) path+=price+"/"

startViewer(path)

}

function goBack(){

if(historyStack.length>0){

let fn=historyStack.pop()

fn()

}

}

home()

