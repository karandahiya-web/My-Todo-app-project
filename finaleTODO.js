let search = document.querySelector("#search");
let addbtn = document.querySelector(".adbtn");
let task = document.querySelector(".task");
let fullcontainer = document.querySelector(".full-container");
let allbtn = document.querySelector(".all");
let activebtn = document.querySelector(".active")
let compbtn = document.querySelector(".completed");
let localtxt = "";
let list = document.querySelector(".list");
let body = document.querySelector("body");
let defaultTxt = document.querySelector(".default-txt")

let task_store = [

];
search.addEventListener("input", (event) => {
    localtxt = event.target.value;

})
addbtn.onclick = () => {
    createElement(localtxt);

}

function createElement(txt) {
    // let work=document.createElement(" ")
    let work = txt;
    let status = true;
    let info = { work, status };
    task_store.push(info);
    tabManagement(task_store);

}

allbtn.onclick = () => {
    tabManagement(task_store);
    defaultTxt.innerText = "Your All Task";
    allbtn.classList.add("btn-clicked");
    activebtn.classList.remove("btn-clicked");
    compbtn.classList.remove("btn-clicked");
    // console.log()
}

activebtn.onclick = () => {
    activebtn.classList.add("btn-clicked");
    allbtn.classList.remove("btn-clicked");
    compbtn.classList.remove("btn-clicked");
    defaultTxt.innerText = "Your Active Task";

    let activeArr = task_store.filter((el) => {
        return el.status === true;
    })
    // tabManagement(null);
    tabManagement(activeArr);
    console.log(activeArr);

}
compbtn.onclick = () => {
    defaultTxt.innerText = "Your Completed Task";
    compbtn.classList.add("btn-clicked");
    allbtn.classList.remove("btn-clicked");
    activebtn.classList.remove("btn-clicked");
    let completeArr = task_store.filter((el, index) => { //in filter or foreach element come itself due to local variable or parameter
        return el.status === false;
    })
    console.log(completeArr);
    tabManagement(completeArr);
}

function tabManagement(arr) {
    list.innerHTML = "";
    for (let i = 0; i < arr.length; i++) {
        let box = document.createElement("div");
        box.classList.add("box");
        let icon = document.createElement("i");
        icon.classList.add("fa-solid");
        icon.classList.add("fa-ellipsis");
        icon.classList.add("icon");

        //task section
        let task = document.createElement("div");
        task.classList.add("task");

        let check = document.createElement("input");
        check.setAttribute("type", "checkbox");

        check.classList.add("check");

        let text = document.createElement("p");
        text.classList.add("task-txt");
        text.innerText = arr[i].work;

        task.appendChild(check);
        task.appendChild(text);
        box.appendChild(task);
        box.appendChild(icon);

        //menu section 
        let menuContainer = document.createElement("div");
        menuContainer.classList.add("menu-container");
        let menu = document.createElement("div");
        menu.classList.add("menu");

        let edit = document.createElement("li");
        editlIcon = document.createElement("i");
        editlIcon.classList.add("fa-solid");
        editlIcon.classList.add("fa-pencil");

        edit.classList.add("menu-li");
        edit.innerText = "Edit Task";
        edit.prepend(editlIcon);

        let del = document.createElement("li");
        let delIcon = document.createElement("i");
        delIcon.classList.add("fa-solid");
        delIcon.classList.add("fa-trash");

        del.classList.add("menu-li");
        del.innerText = "Delete Task";
        del.prepend(delIcon);

        del.onclick = () => {
            console.log("helo");
            let currentObj = arr[i];//this is the index of active ar
            let position = task_store.indexOf(currentObj);
            console.log(position)
            task_store.splice(position, 1);
            list.removeChild(box);
        }
        menu.appendChild(edit);
        menu.appendChild(del);
        menuContainer.appendChild(menu)

        icon.onclick = () => {
            menuContainer.classList.toggle("show");

        }
        check.addEventListener("change", () => {
            let index = arr[i];
            let position = task_store.indexOf(index);
            if (task_store[position].status == true) {
                arr[i].status = false;
                // text.classList.add("text-underined");

                tabManagement(arr);
            } else {
                arr[i].status = true;
                // text.classList.remove("text-underined");

                tabManagement(arr);

            }
        })
        if (arr[i].status == true) {
            text.classList.remove("text-underined");
            check.checked = false;
        } else {
            text.classList.add("text-underined");
            check.checked = true;
        }
        // let hamMenu = menuSystem();
        // box.appendChild(hamMenu);
        box.appendChild(menuContainer);
        list.appendChild(box);
        edit.onclick = () => {
            let call = updatingTask(arr, i);
            box.appendChild(call);
            menuContainer.classList.toggle("show");
        }
    }

}

function updatingTask(arr, index) {
    let localtext = "";
    let arrPlaceholder = "Edit " + arr[index].work;
    let editContainer = document.createElement("div");
    editContainer.classList.add("edit");
    let editBar = document.createElement("input");
    editBar.classList.add("edit-bar");
    let update = document.createElement("button");
    update.classList.add("correct");
    let updatIcon = document.createElement("i");
    updatIcon.classList.add("fa-solid");
    updatIcon.classList.add("fa-check");
    update.appendChild(updatIcon);
    let cancel = document.createElement("button");
    cancel.classList.add("cancel");
    let cancelIcon = document.createElement("i");
    cancelIcon.classList.add("fa-solid");
    cancelIcon.classList.add("fa-x");
    cancel.appendChild(cancelIcon);
    editContainer.appendChild(editBar);
    editContainer.appendChild(update);
    editContainer.appendChild(cancel);
    editBar.setAttribute("placeholder", arrPlaceholder);
    editBar.addEventListener("input", (event) => {
        localtext = event.target.value;
    })
    update.onclick = () => {
        let store = arr[index];
        let position = task_store.indexOf(store);
        task_store[position].work = localtext;
        tabManagement(arr);

    }
    cancel.onclick = () => {
        editContainer.remove();
        tabManagement(arr);
    }
    return editContainer;
}
// tabManagement(task_store);

//for understanding
// let newar=[];
// let work="homework;";
// let status="complete";
// let newobj={status,work};
// newar.push(newobj);


// function menuSystem() {

//     box.appendChild(menu);

// }

//for testing

//  let tempicon = document.querySelector(".icon")
//  let Hmenu = document.querySelector(".menu");
//  let menucon=document.querySelector(".menu-container")
// tempicon.onclick = () => {
//     menucon.classList.toggle("show")
//     console.log("cliked")
// }

//theory checking
// let testing =document.querySelector(".testing");
// let str="hellow sir";
// testing.innerText=str;
// testing.style.textDecoration="line-through"