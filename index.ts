enum colors{
    red,
    green,
    blue
}
let username:string="Name";
let age:number=0;
const button = document.getElementById('mainBTN') as HTMLButtonElement;
const select = document.getElementById('mainSL') as HTMLSelectElement;
const div = document.getElementById('mainD') as HTMLDivElement;
const hobbyel=document.getElementById('hobbyInp') as HTMLInputElement;
const stagel=document.getElementById('stagInp') as HTMLInputElement;
username = prompt("Введи своє ім'я", "Відсутнє") as string;
age = Number(prompt("Введи свій вік","0") as string);


function cycleEnum(container:HTMLElement){
    let elemType:string="";
    if (container instanceof HTMLSelectElement){
        elemType="option"
    }
    else if(container instanceof HTMLUListElement){
                elemType="li"
    }
    for(let color in colors){
    if(isNaN(Number(color))){
        let listEl=document.createElement(elemType);
        listEl.textContent=color;
        container.appendChild(listEl)
    }
  }
}
function greet(hobby:string="",stag:number=0):string{
  if (hobby=="")
    return  `Привіт, ${username}! Тобі ${age} роки.`
  else if(stag>5)
    return `Привіт, ${username}! Тобі ${age} роки. Твоє хоббі — ${hobby}. Вау, ти справжній експерт у ${hobby}!`
  else if(stag>=1)
        return `Привіт, ${username}! Тобі ${age} роки. Твоє хоббі — ${hobby}. Чудово, ти вже маєш досвід у ${hobby}!`
  else 
    return `Привіт, ${username}! Тобі ${age} роки. Твоє хоббі — ${hobby}. Все попереду! Починати нове хобі — це цікаво.`
}
alert(greet())
cycleEnum(select)

button.addEventListener('click', (e: MouseEvent) => {
  div.textContent=greet(hobbyel.value,Number(stagel.value))
  const list=document.createElement("ul")
  cycleEnum(list)
  div.appendChild(list)
  let newColor:string=select.value
  div.style.backgroundColor=newColor;

});