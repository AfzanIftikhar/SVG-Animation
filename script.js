let initialPath = "M 20 100 Q 500 100 990 100"

let finalPath = "M 20 100 Q 500 100 990 100"


let stroke = document.querySelector("#stroke")
stroke.addEventListener("mousemove" , function(dets){

    console.log(dets)
    initialPath = `M 20 100 Q ${dets.x} ${dets.y} 990 100`
    gsap.to("svg path" , {
        attr : {d : initialPath},
        duration : 0.3,
        ease:"power3.out"
        

    })
})
stroke.addEventListener("mouseleave" , function(dets){

    console.log(dets)
    
    gsap.to("svg path" , {
        attr : {d : finalPath},
        duration:1.5,
        ease:"elastic.out(1,0.2)"
    })
})