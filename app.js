var icon =document.getElementById("icon");

     icon.onclick = function(){
         document.body.classList.toggle("dark-thems")
         if(document.body.classList.contains("dark-thems")){
            icon.src="sun.PNG.png";
         }else{
            icon.src="mood.PNG.png";
         }
         
  }
