const hamburger =
document.getElementById("hamburger");

const toolbar =
document.getElementById("toolbar");

hamburger.addEventListener("click",()=>{

toolbar.style.display =
toolbar.style.display==="flex"
?"none":"flex";

});



const accountBtn =
document.getElementById("accountBtn");

const accountDropdown =
document.getElementById("accountDropdown");

accountBtn.addEventListener("click",()=>{

accountDropdown.style.display=
accountDropdown.style.display==="block"
?"none":"block";

});


const cookie =
document.getElementById("cookie");

document.getElementById("accept")
.addEventListener("click",()=>{

cookie.style.display="none";

});

document.getElementById("reject")
.addEventListener("click",()=>{

cookie.style.display="none";

});