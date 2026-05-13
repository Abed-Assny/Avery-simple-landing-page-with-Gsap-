document.addEventListener("DOMContentLoaded", (event) => {
    
    let tl = gsap.timeline();

    document.fonts.ready.then(() => {

    tl.from(".h1" ,{
        y:80,
        opacity:0,
        duration:1,
        clipPath:"inset(0% 0% 100% 0%)",
        ease:"power3.in",
    })

    .from(".p0", {
        y:-80,
        opacity:0,
        duration:1,
        clipPath:"inset (100% 0% 0% 0%)",
        ease:"power3.in",
    },"<")

    .from(".img1", {
        y:100,
        x:"50vw",
        opacity:0,
        rotation:45,
        duration:1.2,
        ease:"power3.out",
    })

    .from(".img2", {
        opacity:0,
        y:100,
        x:"-50vw",
        rotation:-45,
        duration:1.2,
        ease:"power3.out",
    })

    .from(".box", {
        scale:0,
        opacity:0,
       duration:1.2,
        transformOrigin:"center center",
        ease: "elastic.out(1,0.3)",
        stagger:{
            each:0.3, from:"center",
        }
    })

   });
   });