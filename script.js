const btn = document.getElementById("btn");
const flower = document.getElementById("flower");

btn.addEventListener("click", ()=>{

    flower.classList.toggle("show");

    for(let i=0;i<40;i++){

        const spark = document.createElement("div");

        spark.classList.add("spark","magic");

        document.body.appendChild(spark);

        let x = window.innerWidth / 2 + (Math.random()*250-125);
        let y = window.innerHeight - 170;

        spark.style.left = x + "px";
        spark.style.top = y + "px";

        spark.style.animationDuration =
        (Math.random()*2+2)+"s";

        spark.style.transform =
        `scale(${Math.random()*2})`;

        setTimeout(()=>{
            spark.remove();
        },3000);
    }

});