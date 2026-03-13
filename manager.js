function openManager(){

let html=`

<h2 style="padding:20px">画像管理</h2>

<input type="file" id="upload" multiple>

<div id="imageList"></div>

<button onclick="saveOrder()">保存</button>
`

document.getElementById("screen").innerHTML=html

loadManager()

}

function loadManager(){

let list=document.getElementById("imageList")

list.innerHTML=""

images.forEach((src,i)=>{

let div=document.createElement("div")

div.className="manageItem"

div.draggable=true

div.dataset.index=i

div.innerHTML=`<img src="${src}" width="80"> <span>☰</span> <button onclick="removeImage(${i})">削除</button>`

list.appendChild(div)

})

enableDrag()

}

function enableDrag(){

let items=document.querySelectorAll(".manageItem")

items.forEach(item=>{

item.addEventListener("dragstart",e=>{
dragIndex=e.target.dataset.index
})

item.addEventListener("dragover",e=>{
e.preventDefault()
})

item.addEventListener("drop",e=>{

let dropIndex=e.target.closest(".manageItem").dataset.index

let temp=images[dragIndex]

images.splice(dragIndex,1)

images.splice(dropIndex,0,temp)

loadManager()

})

})

}

function removeImage(i){

images.splice(i,1)

loadManager()

}

function saveOrder(){

localStorage.setItem("order_"+item,JSON.stringify(images))

alert("保存しました")

}
