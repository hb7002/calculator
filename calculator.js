let intput_screen=document.querySelector(".int");
let string="";
let buttons=document.querySelectorAll("button");
let ac=document.getElementById("AC");
let del=document.getElementById("del");
console.log(del)
ac.addEventListener("click",()=>{
    string="";
    intput_screen.value=0;
})
del.addEventListener("click",()=>{
    string=string.slice(0,-1);
    intput_screen.value=string;                                                               
})
buttons.forEach((but)=>{
    but.addEventListener("click",()=>{
        if (but.id === "AC" || but.id === "del") return;
        if (but.innerText!="="){
            string+=but.innerText;
            intput_screen.value=string;
        }
        else{
            try{
            let result=eval(string);
            intput_screen.value=result;
            string=result.toString();
            }
            catch{
                string="";
                intput_screen.value="ERROR";
            }
        }
    });
});