function startVerify(){
  document.getElementById("status").innerText = "Verifying...";
  
  setTimeout(()=>{
    window.location.href="form.html";
  },10000);
}

function nextStep(){
  document.getElementById("wait").innerText="Please wait...";
  
  setTimeout(()=>{
    window.location.href="final.html";
  },10000);
}

if(document.querySelector(".timer")){
  let t=15;
  let timer=document.querySelector(".timer");

  let interval=setInterval(()=>{
    t--;
    timer.innerText=t;

    if(t===0){
      clearInterval(interval);
      document.getElementById("success").style.display="block";
    }
  },1000);
}
