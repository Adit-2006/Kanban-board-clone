// flags
let modalFlag = false;

// Elements
const addBtn = document.querySelector(".add-btn");
const modalCont = document.querySelector(".modal-cont");
const modalTaskArea = document.querySelector('.textArea-cont');
const mainCont = document.querySelector('.main-cont');
const allPriorityColors = document.querySelectorAll('.priority-color');


const ticketsFromLS = JSON.parse(localStorage.getItem('Myticket')) || [];

const ticketsArr = ticketsFromLS;

let ticketColor = 'lightpink';

let taskId = 1;

let closeLock = "fa-lock";
let openLock = "fa-lock-open";

let colorsArr = ['lightpink', 'lightgreen', 'lightblue', 'black'];


function init(){
  ticketsFromLS.forEach(function(ticket){
    createTicket(ticket.ticketTask);
  })
}
init();

// this section opens and closes the modal
addBtn.addEventListener("click", function () {
  if (modalFlag == false) {
    modalCont.style.display = "flex";
    modalFlag = true;
  } else {
    modalCont.style.display = "none";
    modalFlag = false;
  }
});


// Add the Task and createTicket
modalCont.addEventListener('keydown' , function(e){
   
   if(e.key=='Shift'){
    let task = modalTaskArea.value
    // generate the ticket
    createTicket(task)
    modalCont.style.display = "none";
    modalFlag = false;
    let colour = ticketColor;
    ticketsArr.push({ticketTask: task, ticketId: taskId, ticketColor : colour});

    localStorage.setItem( "Myticket", JSON.stringify(ticketsArr));

   }

   // we will do nothing
})

// function to create or generate the ticket

function createTicket(ticketTask){
  const ticketCont =   document.createElement('div')
  ticketCont.setAttribute('class' , 'ticket-cont')

 ticketCont.innerHTML= ` <div style="background-color:${ticketColor};" class="ticket-color"></div>
 <div class="ticket-id">${taskId++}</div>
 <div class="task-area">${ticketTask}</div>
 <div class="ticket-lock">
    <i class="fa-solid fa-lock"></i>
 </div>`



 mainCont.appendChild(ticketCont)
 handleLock(ticketCont); 
 handleColor(ticketCont);

 modalCont.style.display = "none";
 modalFlag = false;
 modalTaskArea.value = "";

}


allPriorityColors.forEach(function(colorElem){
  colorElem.addEventListener('click' , function(){
    
     allPriorityColors.forEach(function(priorityColor){
        priorityColor.classList.remove("active")
     })
    
     colorElem.classList.add('active')
     const color =  colorElem.classList[0]
     ticketColor = color
  })
})

//handle the lock
function handleLock(ticket){
    const ticketLockContainer = ticket.querySelector('.ticket-lock');
    const ticketLock = ticketLockContainer.children[0]; 
    const ticketTaskArea = ticket.querySelector('.task-area');
    ticketLock.addEventListener("click", function(){
        if (ticketLock.classList.contains(closeLock)){
            ticketLock.classList.remove(closeLock);
            ticketLock.classList.add(openLock);
            ticketTaskArea.setAttribute('contenteditable', 'true');
        }
        else{ 
            ticketLock.classList.remove(openLock);
            ticketLock.classList.add(closeLock);
            ticketTaskArea.setAttribute('contenteditable', 'false');
        }
    })
}

//handle colour
function handleColor(ticket){
    const ticketColorBand = ticket.querySelector(".ticket-color");
    ticketColorBand.addEventListener("click", function(){
        let currentColor = ticketColorBand.style.backgroundColor;
        let currentColorIndex = colorsArr.findIndex(function(color){
            return color == currentColor;
        })
        const nextColorIndex = (currentColorIndex + 1) % colorsArr.length;
        const nextColor = colorsArr[nextColorIndex];
        ticketColorBand.style.backgroundColor = nextColor;
        
    })
}

// Filtering 
const filterColor = document.querySelectorAll(".color");

filterColor.forEach(function(filterEle){
  filterEle.addEventListener("click", function(){
    let eleColor = filterEle.classList[0];

    let allTicket = document.querySelectorAll(".ticket-cont");

    allTicket.forEach(function(ele){
      let filterPart = ele.querySelector(".ticket-color");
      if (filterPart.style.backgroundColor === eleColor){
        ele.style.display = "";
      }
      else{
        ele.style.display = "none";
      }
    })
  filterEle.addEventListener("dblclick", function(){
    const allTicket = document.querySelectorAll(".ticket-cont");
    allTicket.forEach(function(e){
      e.style.display = "";
    })
  })  
  })
})

// Delete Button
const delBtn = document.querySelector(".remove-btn");

delBtn.addEventListener("click", function(){
  let delEle = document.querySelectorAll(".ticket-cont");
  delEle.forEach(function(ele){
    ele.remove();
  })
  localStorage.removeItem("Myticket");
})