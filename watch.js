

function showTime(){

    let dat = new Date();
     let h = dat.getHours();
     let m = dat.getMinutes();
     let s = dat.getSeconds();

     let period = "AM";
if(h>=12){
    period = "PM";

}else{
    period = "AM";
}

if(h>12){
     h = h-12;

    }
if(h==0){
        h=12;
    }

if(s<10){
    s = "0"+s;
     }
if(h<10){
        h = "0"+h;

     }
if(m<10){
        m = "0"+m;
     }
    
let timingString = `${h} : ${m} : ${s} : ${period}`;
let time = document.getElementById("time");
  
time.innerHTML = timingString;   


setTimeout(showTime,1000)

}