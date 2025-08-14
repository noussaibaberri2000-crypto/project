//declaration
let myinput = document.getElementById("myinput")
let myAddbutton = document.getElementById("mybutton")
let mylist = document.getElementById("mylist")
let myErrortask = document.getElementById("taskerror")
    //add button clik
myAddbutton.addEventListener("click", () => {
    inputvalue = document.getElementById("myinput").value
    if (inputvalue != "") {
        myErrortask.classList.add("hide")
        myErrortask.classList.remove("play")
        myinput.classList.remove("outline")
            //crate div ad ssttiling
        let taskbare = document.createElement("div")
        taskbare.classList.add("taskbare")
            //crate li and adding style
        let myli = document.createElement("li")
        myli.classList.add("myli")
        myli.textContent = inputvalue

        //craet btns div
        let btns = document.createElement("div")
        btns.classList.add("btns")

        //craet button
        //crate delet
        let deltbtn = document.createElement("button")
        deltbtn.innerText = "Delete"
        deltbtn.classList.add("deltbtn")

        //crate updut
        let udpbtn = document.createElement("button")
        udpbtn.innerText = "Update"
        udpbtn.classList.add("udpbtn")


        //crate check
        let chkbtn = document.createElement("button")
        chkbtn.innerText = "Check"
        chkbtn.classList.add("chkbtn")
            //links1 parants with btns div
        btns.appendChild(deltbtn)
        btns.appendChild(udpbtn)
        btns.appendChild(chkbtn)
            //links 2 partns with  li bnts binsba taskbare
        taskbare.appendChild(myli)
        taskbare.appendChild(btns)
            //3 links parant with mylist 

        mylist.appendChild(taskbare)
            //new tas
        myinput.value = ""

    } else {
        myErrortask.classList.add("play")
        myErrortask.classList.remove("hide")
        myinput.classList.add("outline")

    }

})
mylist.addEventListener("click", (event) => {
    if (event.target.classList.contains("deltbtn")) {
        event.target.parentElement.parentElement.remove()
    }
    if (event.target.classList.contains("udpbtn")) {
        let newvalue = prompt("Update your task:");
        // != null معناها ماهوش فارغ (المستخدم ما ضغطش Cancel)
        if (newvalue != null && newvalue != "") {
            myErrortask.classList.add("play");
            myErrortask.classList.remove("hide");
            myinput.classList.add("outline");
            let myli = event.target.parentElement.parentElement.querySelector(".myli");
            myli.innerText = newvalue;
        } else {
            myErrortask.classList.add("play");
            myErrortask.classList.remove("hide");
            myinput.classList.add("outline");
        }
    }
    if (event.target.classList.contains("chkbtn")) {
        if (event.target.innerHTML == "check") {
            event.target.parentElement.parentElement.classList.add("greenchek");
            event.target.innerHTML = "notyet"
        } else {
            event.target.parentElement.parentElement.classList.remove("greenchek");
            event.target.innerHTML = "check"
        }
    }

})