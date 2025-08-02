const linkArchor = document.getElementById("linkTag");
window.addEventListener("DOMContentLoaded", function(){

    const maindiv = document.getElementById("mainDiv");

    linkArchor.addEventListener("click", function(event){
        event.preventDefault();
        maindiv.className = "showing";
        
    })    
    
})