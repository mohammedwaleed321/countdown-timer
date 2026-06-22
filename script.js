const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const seconds_value = document.getElementById("seconds-value");
const minutes_value = document.getElementById("minutes-value");
const enter_div = document.getElementById("enter");
const time_div = document.getElementById("time");
const display_mins = document.getElementById("minutes-displayer");
const display_secs = document.getElementById("seconds-displayer");
let i = 0;
seconds_value.addEventListener("input" , function() {
    if(seconds_value.value < 0) {
        seconds_value.value = 0;
    }
    if(seconds_value.value > 59) {
        seconds_value.value = 59;
    }
    if(seconds_value.value == 0 && minutes_value.value > 0) {
        seconds_value.value = 0;
    }
});
minutes_value.addEventListener("input", function() {
    if(minutes_value.value < 1) {
        minutes_value.value = 0;
    }
    if(minutes_value.value > 59) {
        minutes_value.value = 59;
    }
});
async function counting() {
    display_mins.textContent = minutes_value.value;
    while(i < seconds_value.value) {
        
        display_secs.textContent = seconds_value.value;
        seconds_value.value -= 1;
        await wait(1000);
    }
        while(seconds_value.value < minutes_value.value) {
            if(minutes_value.value > 0 && seconds_value.value == 0) {
            minutes_value.value -= 1;
            seconds_value.value = 59;
            display_mins.textContent = minutes_value.value;
            while(i < seconds_value.value) {
                display_secs.textContent = seconds_value.value;
                seconds_value.value -= 1;
                await wait(1000);
            }
            }
        }
}
function checking() {
    if(seconds_value.value == "" || seconds_value == 0 && minutes_value.value == 0) {
        alert("please enter seconds to countdown");
    }
    if(minutes_value.value > seconds_value.value && seconds_value.value == 0) {
        enter_div.style.display = "none";
        time_div.style.display = "block";
        counting();
    }
    else {
        enter_div.style.display = "none";
        time_div.style.display = "block";
        counting();
    }
}
function reset() {
    location.reload();
}
function stoptimer() {
    i = 100;
    display_mins.textContent = minutes_value.value;
    display_secs.textContent = seconds_value.value;
}