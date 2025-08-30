gsap.registerPlugin(ScrollTrigger);

const locoScroll = new LocomotiveScroll({
  el: document.querySelector(".main"),
  smooth: true,

  // for tablet smooth
  tablet: { smooth: true },

  // for mobile
  smartphone: { smooth: true }
});
locoScroll.on("scroll", ScrollTrigger.update);

ScrollTrigger.scrollerProxy(".main", {
  scrollTop(value) {
    return arguments.length
      ? locoScroll.scrollTo(value, 0, 0)
      : locoScroll.scroll.instance.scroll.y;
  },
  getBoundingClientRect() {
    return {
      top: 0,
      left: 0,
      width: window.innerWidth,
      height: window.innerHeight
    };
  }

  // follwoing line is not required to work pinning on touch screen

  /* pinType: document.querySelector(".smooth-scroll").style.transform
    ? "transform"
    : "fixed"*/
});

ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

ScrollTrigger.refresh();

//-----------------------------------------------------------------------------------------------------

let nav = document.querySelector("nav");
let tl = gsap.timeline({paused:true, defaults:{ease:"power2.out"}});

tl.to(".navbottom", {
    height:"25vh",
})
.to(".nav2 h5", {
    autoAlpha:1,
    duration:0.2,
})
.from(".nav2 h5 span", {
    y:20,
    opacity:0,
    stagger:{amount:0.6}
});

nav.addEventListener("mouseenter", () => {
    tl.play();
});

nav.addEventListener("mouseleave", () => {
    tl.reverse();
});

//-----------------------------------------------------------------------------------------------------

var rightele = document.querySelectorAll(".right-ele");
var righteleImg = document.querySelectorAll(".right-ele img");

rightele.forEach((ele, index) => {
  ele.addEventListener("mouseenter", () => {
    gsap.to(righteleImg[index], { opacity: 1, scale: 1, duration: 0.3 });
  });

  ele.addEventListener("mouseleave", () => {
    gsap.to(righteleImg[index], { opacity: 0, scale: 0, duration: 0.3 });
  });

  ele.addEventListener("mousemove", function (dets) {
    gsap.to(righteleImg[index], {
      x: dets.clientX - ele.getBoundingClientRect().x - 90,
      y: dets.clientY - ele.getBoundingClientRect().y -100,
      duration: 0.2,
      ease: "power2.out"
    });
  });
});

//----------------------------------------------------------------------------------------------------

var page3center=document.querySelector(".page3center");
var video=document.querySelector(".page3-video")

gsap.set(video, { scale: 0, opacity: 0, pointerEvents: "none" });

page3center.addEventListener("click" , ()=>{
  video.play(),
  gsap.to(video,{
  scale:1,
  opacity:1,
  duration:0.5,
  pointerEvents:"auto",
  })
})

video.addEventListener("click", ()=>{
  event.stopPropagation();
  video.pause();
  gsap.to(video,{
  scale:0,
  opacity:0,
  duration:0.5,
  pointerEvents:"none",
  })
})

//-------------------------------------------------------------------------------------------------------

var secright=document.querySelectorAll(".sec-right");

secright.forEach(function (ele) {
    ele.addEventListener("mouseenter",function(){
      gsap.to(ele.children[1],{
        opacity:1,
      })
      ele.children[1].play();
    })

    ele.addEventListener("mouseleave",function(){
      gsap.to(ele.children[1],{
        opacity:0,
      })
      ele.children[1].load();
    })
})

//--------------------------------------------------------------------------------------------------------

gsap.from(".btm6-parts h4", {
  x: 0,
  duration: 1,
  stagger: {
    amount: -0.5
  },
  scrollTrigger: {
    trigger: ".page6-bottom", 
    scroller: ".main",        
    start: "top 90%",         
    end: "top 20%",
    scrub: true
  }
});

//--------------------------------------------------------------------------------------------------------

var tl1 = gsap.timeline()
    tl1.from(".page1", {
        opacity: 0,
        duration: 0.2,
        delay: 0.2
    })
    tl1.from(".page1", {
        transform: "scaleX(0.7) scaleY(0.2) translateY(80%)",
        borderRadius: "150px",
        duration: 2,
        ease: "expo.out"
    })
    tl1.from("nav", {
        opacity: 0,
        delay: -0.2
    })
    tl1.from(".page1 h1, .page1 p, .page1 div", {
        opacity: 0,
        duration: 0.5,
        stagger: 0.2
    })