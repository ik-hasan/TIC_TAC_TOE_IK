let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#resetbtn");
let turn=true;
let newgame=document.querySelector(".newgame");
let msg_container=document.querySelector(".msg-container");
let msg=document.querySelector(".msg");
let x=0;



const resetgame=()=>{
    turn=true;
    enableboxes();
    msg_container.classList.add("hide");
}

const enableboxes=()=>{
    for(let x of boxes){
        x.disabled=false;
        x.innerText="";
    }
}

const winpattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];



//when we clicked on box then what happend in it
boxes.forEach((box)=>{
    box.addEventListener("click" ,()=>{
        if(turn===true){
            box.innerText="O";
            turn=false;
            box.disabled=true;
        }
        else{
            box.innerText="X";
            turn=true;
            box.disabled=true;
        }
        // box.disabled=true;
        checkWinner();
        if(box.innerText=="O"){
            box.classList.add("font");
        }
    })
})

const disableboxes=()=>{
    for(let x of boxes){
        x.disabled=true;
    }
}

const displayWinner=(zz)=>{
    msg.innerText=`CONGRATULATIONS THE WINNER IS ${zz}`;
    msg_container.classList.remove("hide");
    disableboxes();
}

const checkWinner=()=>{
    for(let pattern of winpattern){
        let pos1=boxes[pattern[0]].innerText;
        let pos2=boxes[pattern[1]].innerText;
        let pos3=boxes[pattern[2]].innerText;

        if(pos1!="" && pos2!="" && pos3!="" ){
            if(pos1===pos2 && pos2===pos3){
                displayWinner(pos1);
            }
        }
    }

}

newgame.addEventListener("click", resetgame);
resetbtn.addEventListener("click",resetgame);

