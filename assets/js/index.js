// ^ Write your JavaScript code here
// class="fontawesome-i2svg-active fontawesome-i2svg-complete dark"
// class="fontawesome-i2svg-active fontawesome-i2svg-complete"

var htmlElement = document.documentElement;
console.log(htmlElement);

// id="theme-toggle-button"
var btnToggle = document.getElementById("theme-toggle-button");

// btnToggle.addEventListener("click" ,toggleDarkLightMode)
btnToggle.addEventListener("click", () => htmlElement.classList.toggle("dark"));

function toggleDarkLightMode() {
  // htmlElement.classList.remove("dark")
  // if (htmlElement.classList.contains("dark")){
  //     htmlElement.classList.remove("dark")
  // }else{
  //             htmlElement.classList.add("dark")

  // }

  htmlElement.classList.toggle("dark");
}

//دا موجود
//
//
//
// hover:scale-110 group opacity-100 visible"

//  hover:scale-110 group opacity-0 invisible"

// id="scroll-to-top"

var rocketBtn = document.getElementById("scroll-to-top");

window.addEventListener("scroll", () => {
  // console.log("hello")
  // console.log(window.scrollY)
  window.scrollY > window.innerHeight / 4
    ? rocketBtn.classList.remove("opacity-0", "invisible")
    : rocketBtn.classList.add("opacity-0", "invisible");
  // window.innerHeight
  // console.log(innerHeight)
});
rocketBtn.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" })
);

// function scrollToTop(){
//     window.scrollTo({
//         top:0,
//         behavior:"smooth"
//     })
// }

// #hero-section,
//   #about,
//   #portfolio,
//   #experience,
//   #testimonials,
//   #contact

var linkList = document.querySelectorAll(".nav-links a");
console.log(linkList);
for (let i = 0; i < linkList.length; ++i) {
  linkList[i].addEventListener("click", function () {
    for (let y = 0; y < linkList.length; ++y) {
      linkList[y].classList.remove("active");
    }
    // console.log(i)
    linkList[i].classList.add("active");
  });
}

var sectionList = document.querySelectorAll(
  "#hero-section, #about, #portfolio,#experience, #testimonials, #contact"
);
window.addEventListener("scroll", function () {
  for (var i = 0; i < sectionList.length; ++i) {
    var navLink = document.querySelector(`a[href="#${sectionList[i].id}"]`);
    // navLink.classList.add("active")
    var rect = sectionList[i].getBoundingClientRect();
    if (rect.top < innerHeight / 4 && rect.bottom > innerHeight / 4) {
      navLink.classList.add("active");
    } else {
      navLink.classList.remove("active");
    }

    // console.log(navLink)
  }
});

// sectionList[0].getBoundingClientRect()
// console.log(sectionList[0].getBoundingClientRect())
// var sectionList =document.querySelectorAll( "#hero-section, #about, #portfolio,#experience, #testimonials, #contact")
// var observer = new IntersectionObserver(observerCallBack,{threshold:.25});
// function observerCallBack(enteries , observer){
// console.log(enteries)
// }
// for(var i=0 ; i<sectionList.length ;++i){
// observer.observe(sectionList[i])
// }
// id="settings-toggle"
// id="settings-sidebar"
document.getElementById("settings-toggle").addEventListener("click", function(){
    document.getElementById("settings-sidebar").classList.toggle("translate-x-full");
});

var allFontsBtn=document.querySelectorAll(".myFonts button")
for(let i=0 ; i<allFontsBtn.length;i++){
  allFontsBtn[i].addEventListener("click" , function(){
    for(let x=0 ; x<allFontsBtn.length;x++){
      allFontsBtn[x].classList.remove("active")



 }
 allFontsBtn[i].classList.add("active")
 if(allFontsBtn[i].getAttribute("data-font")==="alexandria"){
  document.body.classList.add("font-alexandria")
  document.body.classList.remove("font-tajawal")
  document.body.classList.remove("font-cairo")
  localStorage.setItem('font',allFontsBtn[i].getAttribute("data-font"))


 }else if (allFontsBtn[i].getAttribute("data-font")==="tajawal"){
document.body.classList.add("font-tajawal")
  document.body.classList.remove("font-alexandria")
    document.body.classList.remove("font-cairo")
  localStorage.setItem('font',allFontsBtn[i].getAttribute("data-font"))


 }else if (allFontsBtn[i].getAttribute("data-font")==="cairo"){
  document.body.classList.add("font-cairo")
document.body.classList.remove("font-tajawal")
  document.body.classList.remove("font-alexandria")
  localStorage.setItem('font',allFontsBtn[i].getAttribute("data-font"))

 }
 })
}
var colors = ["#6366f1","#ec4899","#10b981","#ef4444","#f59e0b"];
var grid = document.getElementById("theme-colors-grid");

colors.forEach(function(color, i){
  var btn = document.createElement("button");
  btn.setAttribute("data-primary", color);
  btn.style.background = color;
  btn.style.width = "30px";
  btn.style.height = "30px";
  btn.style.border = "none";
  btn.style.borderRadius = "50%";
  btn.style.cursor = "pointer";
  btn.style.display = "inline-block";
  btn.style.margin = "3px";

  // إضافة active على الأول
  if(i==0) btn.classList.add("active");

  grid.appendChild(btn);
});


// class="portfolio-filter px-8 py-3 rounded-xl font-bold transition-all duration-300 hover:bg-slate-100 dark:hover:bg-slate-700 
// active bg-linear-to-r from-primary to-secondary text-white shadow-lg shadow-primary/50"
// style="transition: opacity 0.3s, transform 0.3s; opacity: 0; transform: scale(0.8); display: none;"

var allFiltersBtn = document.querySelectorAll("#portfolio-filters button");
var allCardsPortfolio = document.querySelectorAll(".portfolio-item");

for (let i = 0; i < allFiltersBtn.length; i++) {
  allFiltersBtn[i].addEventListener("click", function () {

    for (let b = 0; b < allFiltersBtn.length; b++) {
      allFiltersBtn[b].classList.remove(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary"
      );
    }
    allFiltersBtn[i].classList.add(
      "active",
      "bg-linear-to-r",
      "from-primary",
      "to-secondary"
    );

    var categ = allFiltersBtn[i].getAttribute("data-filter");

    for (let x = 0; x < allCardsPortfolio.length; x++) {
      allCardsPortfolio[x].style.transition = "all 0.3s ease";
      allCardsPortfolio[x].style.opacity = "0";
      allCardsPortfolio[x].style.transform = "scale(0.8)";
    }

    setTimeout(function () {
      for (let x = 0; x < allCardsPortfolio.length; x++) {

        if (
          categ === "all" ||
          allCardsPortfolio[x].getAttribute("data-category") === categ
        ) {
          allCardsPortfolio[x].style.display = "block";

          setTimeout(function () {
            allCardsPortfolio[x].style.opacity = "1";
            allCardsPortfolio[x].style.transform = "scale(1)";
          }, 50);

        } else {
          allCardsPortfolio[x].style.display = "none";
        }
      }
    }, 300);

  });
}
var widthCard=document.querySelector(".testimonial-card").offsetWidth
console.log(widthCard)
var index =0
document.getElementById("next-testimonial").addEventListener("click", function(){
  index++
  if(index===4){
    index=0
  }
  update()
})
function update(){
    document.getElementById("testimonials-carousel").style.transform=`translateX(${widthCard*index}px)`

}
document.getElementById("prev-testimonial").addEventListener("click", function(){
  index--
  if(index<0){
    index=3
  }
  update()
})

var allindecators=document.querySelectorAll(".carousel-indicator")
console.log(allindecators)
                   
for (let i = 0; i < allindecators.length; i++) {
  allindecators[i].addEventListener("click", function () {

    for (let x = 0; x < allindecators.length; x++) {
      allindecators[x].classList.remove("active");
    }

    allindecators[i].classList.add("active");

    index = i;
    update();
  });
}

