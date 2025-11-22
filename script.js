let i = document.querySelector("i");
let main = document.querySelector("main");

i.addEventListener("click", function () {
  let div = document.createElement("div");

  div.style.width = "35%";
  div.style.height = "100%";
  div.style.backgroundColor = "#111";
  div.style.position = "absolute";
  div.style.top = "0";
  div.style.right = "0";
  div.style.padding = "4rem";
  div.style.transition = "0.4s ease";
  div.style.transform = "translateX(100%)";
  div.innerHTML = `<div class="nav1">
                    <h1>Menu</h1>
                   <i class="ri-close-line" id="closeBtn"></i>
                   </div>
                     <div class="box">
                     <a href="">Home</a>
                     <a href="">About</a>
                     <a href="">Services</a>
                     <a href="">Conatct</a>
                    </div>`;

  main.appendChild(div);

   setTimeout(() => {
    div.style.transform = "translateX(0)";  
  }, 10);


  let close = document.querySelector("#closeBtn");
  close.addEventListener("click", function () {
    div.style.transform = "translateX(100%)"; 
    setTimeout(() => div.remove(), 400);   
  });
});
