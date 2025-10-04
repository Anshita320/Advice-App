let count=0;

async function getAdvice(){
    const response=await fetch('https://api.adviceslip.com/advice');
const advice = await response.json();
document.getElementById('advice').innerText=advice.slip.advice;
document.getElementById('count').innerText='You have visited ' + ++count + 'times';
    
}