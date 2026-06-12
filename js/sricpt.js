// time set up for the carousel

function clock(){
    var d = new Date();
    var h = d.getHours();
    var m = d.getMinutes();
    var s = d.getSeconds();
    
    document.getElementById("hour").innerHTML = h;
    document.getElementById("minute").innerHTML = m;
    document.getElementById("second").innerHTML = s;

    if(h > 12){
        document.getElementById("format").innerHTML = "PM";
    } else {
        document.getElementById("format").innerHTML = "AM";
    }

    setInterval(clock, 1000);
}
clock();




// couner section start 

let counter = document.querySelectorAll(".counter");
let arr =Array.from(counter)

arr.map((item) => {
    let counte = 0;

    function count(){
        counte++;
        item.innerHTML = counte;
        if(counte == item.dataset.number){
            clearInterval(stop);
        }
       
    }

    let stop = setInterval(function () {
        count()
    }, 1000 / item.dataset.number);

})





// slick slider start

$('.slider').slick({
    dots: false,
    infinite: true,
    speed: 300,
    slidesToScroll: 1,
    slidesToShow: 3,
    centerMode: true,
    variableWidth: true,
    autoplay: true,
    autoplaySpeed: 500,
    prevArrow:'<button class="prev-arrow"><i class="fa-solid fa-arrow-left"></i></button>',
    nextArrow:'<button class="next-arrow"><i class="fa-solid fa-arrow-right"></i></button>'
});