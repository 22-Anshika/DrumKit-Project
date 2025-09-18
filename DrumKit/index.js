var numberOfButtons = document.querySelectorAll(".drum").length;


for (i = 0; i < numberOfButtons; i++){
       document.querySelectorAll("button")[i].addEventListener("click", function () {
          var buttonInnerHTML = this.innerHTML;
          makeSound(buttonInnerHTML);
          buttonAnimation(buttonInnerHTML);
              
       });

}

document.addEventListener("keypress", function(event){
       makeSound(event.key);
       buttonAnimation(event.key);
})



function makeSound (key){
       switch (key){
              
              case "s":
                     var audio = new Audio("./sounds/tom-1.mp3");
                     audio.play();
                     break;
                     
              case "d":
                     var audio = new Audio("./sounds/tom-2.mp3");
                     audio.play();
                     break;

              case "f":
                     var audio = new Audio("./sounds/snare.mp3");
                     audio.play();
                     break;
                            
              case "g":
                     var audio = new Audio("./sounds/crash.mp3");
                     audio.play();
                     break;

              case "h":
                     var audio = new Audio("./sounds/kick.wav");
                     audio.play();
                     break;
                            
              case "j":
                     var audio = new Audio("./sounds/tom-3.mp3");
                     audio.play();
                     break;
                     
              case "k":
                     var audio = new Audio("./sounds/tom-4.mp3");
                     audio.play();
                     break;
                                   
       }
}


function buttonAnimation(currentKey){
       var activeButton = document.querySelector("." + currentKey);
       activeButton.classList.add("pressed");

       setTimeout(function(){
              activeButton.classList.remove("pressed");
       }, 100)
}