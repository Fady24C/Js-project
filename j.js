let ul=document.querySelector(".word ul")
let p=document.querySelector("header p")
let res=document.querySelector(".realword")
let mes=document.querySelector(".pop")
let cont=document.querySelector(".container")
///////////////////////////////
const letters = "abcdefghijklmnopqrstuvwxyz";
let arraychar=Array.from(letters);
arraychar.forEach((i)=>
    {
        ul.innerHTML+=
        `
        <li class="letter-box">${i.toUpperCase()}</li>
        `
    }
)
//////////////////////
const words = {
  programming: ["php", "javascript", "go", "scala", "fortran", "r", "mysql", "python"],
  movies: ["Prestige", "Inception", "Parasite", "Interstellar", "Whiplash", "Memento", "Coco", "Up"],
  people: ["Albert Einstein", "Hitchcock", "Alexander", "Cleopatra", "Mahatma Ghandi"],
  countries: ["Syria", "Palestine", "Yemen", "Egypt", "Bahrain", "Qatar"]
}
///
let arraykey=Object.keys(words);
let randky=arraykey[Math.floor(Math.random() * arraykey.length)];
let randval=words[randky][Math.floor(Math.random() * words[randky].length)]
p.innerHTML=`Category: <span>${randky}</span>`;
///////////////////////////////////
let arrayvalue=Array.from(randval);
console.log(randky);
console.log(randval);
console.log(arrayvalue);
let space=0;
arrayvalue.forEach((l)=>
{
  if(l==" ")
  {
    res.innerHTML+=`<span class="space"></span>`;
    space++;
  }
  else res.innerHTML+=`<span></span>`
}
)
////////////////////////////////////
let arrayspan=Array.from(document.querySelectorAll(".realword span"))
let cntwrg=0;
let cnttru=0;
// console.log(arrayspan)
//////////////////////
ul.addEventListener("click",(li)=>
{
  let stat=false;
  if(li.target.tagName=="LI")
  {
    li.target.classList.add("clicked")
  }
  arrayvalue.forEach((l,index)=>//arrayvalue.indexOf(l)==index in parameter
  {
    if(li.target.innerHTML==l.toUpperCase())
    {
      stat=true;
      arrayspan[index].innerHTML=l.toUpperCase();
      console.log(`True : index:${arrayvalue}=> ${l} =>${index}`)
      cnttru++;
      if((cnttru+space)==arrayvalue.length)
      {
        mesg()
        ul.classList.add("no");
        document.getElementById("success").play();
      }
    }
  })
  if(stat==false)
  {
    cntwrg++;
    if(cntwrg>6)
    {
      mesg()
      ul.classList.add("no");
      document.getElementById("fail").play();

    }
    else if(cntwrg==6)
    {
      mesg()
      document.querySelector(".man").classList.add(`wrg${cntwrg}`)
      ul.classList.add("no");
      document.getElementById("fail").play();      
    }
    else
    {
      document.querySelector(".man").classList.add(`wrg${cntwrg}`)
    }

  }
  console.log(stat);
}
)
////////////////////////////////////////////

function mesg()
{
  mes.classList.add("active")
  cont.classList.add("active")
  if(cntwrg>=6)
    document.querySelector(".pop h2").innerHTML=`Game Over`;
  if((cnttru+space)==arrayvalue.length)
    document.querySelector(".pop h2").innerHTML=`Congratulations`;
}

