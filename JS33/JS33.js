const main = document.getElementById('main')

const del_buttons = document.getElementsByClassName("butdel");

function delete_task(id){
    const task = document.getElementById(id);
    main.removeChild(task);
}

for(const btn of del_buttons){
    btn.onclick = function(e){
      delete_task(btn.parentElement.id)  
    };
}

let task_count = 0;
const addbut = document.getElementById('addbut')
const addinp = document.getElementById('addinp')

function add_task(e){
    task_count++;
    const id = `task${task_count}`
    const value = addinp.value;
    const task_html = `<p class="redact">${value}</p><p></p><button class="butdel"><img src="img/мусор.jpg" width="20px"></button><button class="butredact"><img src="img/редактировать.webp" width="20px"></button>`
    const task = document.createElement("div");
    task.classList.add("dela");
    task.id=id;
    task.innerHTML = task_html;
    const delbutton = task.getElementsByTagName("button")[0]
    delbutton.onclick = function(e){
        delete_task(id);
    }
    const redactbutton = task.getElementsByTagName("button")[1]
    redactbutton.addEventListener('click',editSave)
    main.appendChild(task);
}
addbut.onclick = add_task



let isRedacted = false;
const editSave = function(e){
    let parent;
    if(e.target.tagName === "IMG"){
        parent = e.target.parentElement.parentElement;
    }
    else{
        parent = e.target.parentElement;
    }
    const note = parent.querySelector('.redact');
    if(!isRedacted){
        note.contentEditable = true;
        note.focus();
    }
    else{
        note.contentEditable = false;
    }
    isRedacted = !isRedacted;
}
const redact_buttons = document.querySelectorAll('.butredact');
for(const button of redact_buttons){
    button.addEventListener('click',editSave);
}


