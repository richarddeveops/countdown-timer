// T-minus countdown: set a target and update the display with one-shot timers.
const result=document.getElementById("result");
let countdownTimer=null;let targetTime=0;
// showRemaining: handles one focused part of the application.
const showRemaining=()=>{const difference=targetTime-Date.now();if(difference<=0){result.innerHTML="00 : 00 : 00 : 00<br>THE MOMENT IS HERE";countdownTimer=null;return;}const days=Math.floor(difference/86400000);const hours=Math.floor(difference%86400000/3600000);const minutes=Math.floor(difference%3600000/60000);const seconds=Math.floor(difference%60000/1000);result.innerHTML=days+" days<br>"+hours+" hours · "+minutes+" minutes · "+seconds+" seconds";countdownTimer=setTimeout(showRemaining,1000);};
// startCountdown: handles one focused part of the application.
const startCountdown=()=>{const value=document.getElementById("entry").value;if(value===""){result.innerHTML="Choose a target date and time.";return;}targetTime=new Date(value).getTime();if(targetTime<=Date.now()){result.innerHTML="Choose a future date and time.";return;}if(countdownTimer!==null){clearTimeout(countdownTimer);}showRemaining();};
// stopCountdown: handles one focused part of the application.
const stopCountdown=()=>{if(countdownTimer!==null){clearTimeout(countdownTimer);countdownTimer=null;}result.innerHTML="Countdown paused. Set the target again to restart.";};
document.getElementById("controls").innerHTML='<input id="entry" type="datetime-local"><button onclick="startCountdown()">Start countdown</button><button onclick="stopCountdown()">Pause</button>';