//==========================================
// ScholarSync Notifications
// notifications.js
//==========================================

window.onload = function(){

    initializeNotifications();

}

//==========================================
// INITIALIZE
//==========================================

function initializeNotifications(){

    searchNotifications();

    filterNotifications();

    markAsRead();

    markAllRead();

    deleteNotification();

    autoDarkMode();

}

//==========================================
// SEARCH
//==========================================

function searchNotifications(){

    const search=document.getElementById("search");

    const cards=document.querySelectorAll(".notification");

    search.addEventListener("keyup",()=>{

        const value=search.value.toLowerCase();

        cards.forEach(card=>{

            const text=card.innerText.toLowerCase();

            if(text.includes(value)){

                card.style.display="flex";

            }

            else{

                card.style.display="none";

            }

        });

    });

}

//==========================================
// FILTER
//==========================================

function filterNotifications(){

    const buttons=document.querySelectorAll(".filters button");

    const cards=document.querySelectorAll(".notification");

    buttons.forEach(button=>{

        button.addEventListener("click",()=>{

            buttons.forEach(btn=>btn.classList.remove("active"));

            button.classList.add("active");

            const filter=button.dataset.filter;

            cards.forEach(card=>{

                if(filter==="all"){

                    card.style.display="flex";

                }

                else if(filter==="unread"){

                    card.style.display=

                    card.classList.contains("unread")

                    ?"flex":"none";

                }

                else{

                    card.style.display=

                    card.dataset.type===filter

                    ?"flex":"none";

                }

            });

        });

    });

}

//==========================================
// MARK READ
//==========================================

function markAsRead(){

    document.querySelectorAll(".read").forEach(btn=>{

        btn.addEventListener("click",()=>{

            btn.closest(".notification")

            .classList.remove("unread");

            btn.remove();

        });

    });

}

//==========================================
// MARK ALL
//==========================================

function markAllRead(){

    const button=document.querySelector(".mark-btn");

    button.addEventListener("click",()=>{

        document.querySelectorAll(".notification")

        .forEach(card=>{

            card.classList.remove("unread");

        });

        document.querySelectorAll(".read")

        .forEach(btn=>btn.remove());

    });

}

//==========================================
// DELETE
//==========================================

function deleteNotification(){

    document.querySelectorAll(".delete").forEach(btn=>{

        btn.addEventListener("click",()=>{

            const card=btn.closest(".notification");

            card.style.opacity="0";

            card.style.transform="translateX(100px)";

            setTimeout(()=>{

                card.remove();

                checkEmpty();

            },300);

        });

    });

}

//==========================================
// EMPTY STATE
//==========================================

function checkEmpty(){

    const cards=document.querySelectorAll(".notification");

    const empty=document.querySelector(".empty");

    if(cards.length===0){

        if(empty){

            empty.style.display="block";

        }

    }

}

//==========================================
// DARK MODE
//==========================================

function autoDarkMode(){

    if(localStorage.getItem("theme")==="dark"){

        document.body.classList.add("dark");

    }

}

//==========================================
// SAMPLE NOTIFICATION
//==========================================

function addNotification(title,message,type){

    const list=document.getElementById("notificationList");

    const div=document.createElement("div");

    div.className=`notification unread`;

    div.dataset.type=type;

    div.innerHTML=`

        <div class="icon blue">

            <i class="fas fa-bell"></i>

        </div>

        <div class="content">

            <h3>${title}</h3>

            <p>${message}</p>

            <span>Just Now</span>

        </div>

        <div class="actions">

            <button class="read">

                <i class="fas fa-check"></i>

            </button>

            <button class="delete">

                <i class="fas fa-trash"></i>

            </button>

        </div>

    `;

    list.prepend(div);

    markAsRead();

    deleteNotification();

}

//==========================================
// DEMO DATA
//==========================================

// addNotification(
// "Student Added",
// "A new student has been registered.",
// "student"
// );