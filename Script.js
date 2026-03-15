document.getElementById("about-btn").onclick = function() {
    document.getElementById("h2").innerHTML = "MY name is Keera, I'm in my 19s, I learn web development";
    ["resume","skills","projects","github"].forEach(id=>{
    document.getElementById(id).style.display="block";
});

};

document.getElementById("dark-btn").onclick=function(){
document.body.classList.toggle("dark");
}