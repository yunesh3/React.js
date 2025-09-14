let item=['pen','pencil','book','sticker']
// var p=document.querySelector("p")
let ul=document.getElementById("ul")
item.forEach((ele)=>{
    console.log(ele);
    
    const li=document.createElement("li")
    li.textContent=ele
    ul.appendChild(li)
    
})
var cname =function(){

    console.log('hello');   
}
cname()


let num=()=>{
    number=10
    console.log(odd);
    let b=()=>{
        odd=3
        
    }
    return b()
}
num()



