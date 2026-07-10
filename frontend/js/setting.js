//=========================================
// ScholarSync Settings
// settings.js
//=========================================

document.addEventListener("DOMContentLoaded", () => {

    initializeSettings();

});

//=========================================
// INITIALIZE
//=========================================

function initializeSettings(){

    sidebarNavigation();

    loadTheme();

    logout();

}

//=========================================
// SIDEBAR NAVIGATION
//=========================================

function sidebarNavigation(){

    const items=document.querySelectorAll(".settings-sidebar li");

    const pages=document.querySelectorAll(".page");

    items.forEach(item=>{

        item.addEventListener("click",()=>{

            items.forEach(i=>i.classList.remove("active"));

            item.classList.add("active");

            pages.forEach(page=>page.classList.remove("active"));

            document
            .getElementById(item.dataset.page)
            .classList.add("active");

        });

    });

}

//=========================================
// DARK MODE
//=========================================

const darkSwitch=document.getElementById("darkSwitch");

if(darkSwitch){

    darkSwitch.addEventListener("change",()=>{

        document.body.classList.toggle("dark");

        localStorage.setItem(

            "theme",

            document.body.classList.contains("dark")
            ? "dark"
            : "light"

        );

    });

}

function loadTheme(){

    const theme=localStorage.getItem("theme");

    if(theme==="dark"){

        document.body.classList.add("dark");

        if(darkSwitch){

            darkSwitch.checked=true;

        }

    }

}

//=========================================
// PROFILE IMAGE
//=========================================

function profileImagePreview(){

    const btn=document.querySelector(".profile-image button");

    const img=document.querySelector(".profile-image img");

    if(!btn) return;

    const input=document.createElement("input");

    input.type="file";

    input.accept="image/*";

    btn.addEventListener("click",()=>{

        input.click();

    });

    input.addEventListener("change",(e)=>{

        const file=e.target.files[0];

        if(!file) return;

        const reader=new FileReader();

        reader.onload=function(ev){

            img.src=ev.target.result;

        }

        reader.readAsDataURL(file);

    });

}

//=========================================
// SAVE PROFILE
//=========================================

async function saveProfile(){

const btn=document.querySelector(".save");

btn.addEventListener("click",async()=>{

const token = localStorage.getItem("scholarsync_token");

const inputs=document.querySelectorAll(".profile-info input");

const body={

name:inputs[0].value,

email:inputs[1].value,

phone:inputs[2].value,

gender:document.querySelector("select").value,

address:document.querySelector("textarea").value

};

const res=await fetch(

"https://scholarsync-backend-c15n.onrender.com/api/auth/profile",

{

method:"PUT",

headers:{

"Content-Type":"application/json",

Authorization:"Bearer "+token

},

body:JSON.stringify(body)

}

);

const data=await res.json();

alert(data.message);

});

}

//=========================================
// CHANGE PASSWORD
//=========================================

function changePassword(){

    const security=document.querySelector("#security .save");

    if(!security) return;

    security.addEventListener("click",()=>{

        const inputs=document.querySelectorAll("#security input");

        const current=inputs[0].value;

        const pass=inputs[1].value;

        const confirm=inputs[2].value;

        if(current===""){

            alert("Enter Current Password");

            return;

        }

        if(pass.length<6){

            alert("Password should contain at least 6 characters.");

            return;

        }

        if(pass!==confirm){

            alert("Passwords do not match.");

            return;

        }

        alert("Password Updated Successfully.");

        inputs.forEach(i=>i.value="");

    });

}

//=========================================
// LOGOUT
//=========================================

function logout(){

    const logoutBtn=document.querySelector(".logout-btn");

    if(!logoutBtn) return;

    logoutBtn.addEventListener("click",()=>{

        if(confirm("Do you really want to logout?")){

            localStorage.removeItem("scholarsync_token");
            localStorage.removeItem("scholarsync_user");

            window.location.href="login.html";

        }

    });

}

//=========================================
// NOTIFICATIONS
//=========================================

document.querySelectorAll("#notifications input[type='checkbox']").forEach(box=>{

    box.addEventListener("change",()=>{

        localStorage.setItem(

            box.parentElement.innerText,

            box.checked

        );

    });

});

//=========================================
// LANGUAGE
//=========================================

const language=document.querySelector("#language select");

if(language){

    language.addEventListener("change",()=>{

        localStorage.setItem(

            "language",

            language.value

        );

    });

}

//=========================================
// PROFILE AUTO LOAD
//=========================================


async function loadProfile(){

const token=localStorage.getItem("scholarsync_token")

const res=await fetch(

"https://scholarsync-backend-c15n.onrender.com/api/auth/profile",

{

headers:{

Authorization:"Bearer "+token

}

}

);

const user=await res.json();

const inputs=document.querySelectorAll(".profile-info input");

inputs[0].value=user.name;

inputs[1].value=user.email;

inputs[2].value=user.phone||"";

document.querySelector("select").value=user.gender||"Male";

document.querySelector("textarea").value=user.address||"";

}

//=========================================
// SAVE LOCAL DATA
//=========================================

document.querySelector(".save")?.addEventListener("click",()=>{

    const inputs=document.querySelectorAll(".profile-info input");

    localStorage.setItem("name",inputs[0].value);

    localStorage.setItem("email",inputs[1].value);

    localStorage.setItem("phone",inputs[2].value);

});

//=========================================
// BUTTON RIPPLE
//=========================================

document.querySelectorAll("button").forEach(btn=>{

    btn.addEventListener("click",function(e){

        const circle=document.createElement("span");

        const diameter=Math.max(this.clientWidth,this.clientHeight);

        circle.style.width=diameter+"px";

        circle.style.height=diameter+"px";

        circle.style.left=e.offsetX-diameter/2+"px";

        circle.style.top=e.offsetY-diameter/2+"px";

        circle.classList.add("ripple");

        this.appendChild(circle);

        setTimeout(()=>{

            circle.remove();

        },600);

    });

});