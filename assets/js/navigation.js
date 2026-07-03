function showStep(step){

document
.querySelectorAll('.step')
.forEach(el=>{

el.classList.remove('active');

});

document
.getElementById(
`step${step}`
)
.classList.add('active');

updateStepIndicator(step);

const summaryBar =
document.getElementById(
"summaryBar"
);

if(summaryBar){

if(step === 2){

summaryBar.style.display =
"flex";

}else{

summaryBar.style.display =
"none";

}

}



}


function updateStepIndicator(step){

const dots =
document.querySelectorAll('.dot');

const lines =
document.querySelectorAll('.line');

dots.forEach(dot=>{

dot.classList.remove('active');

});

lines.forEach(line=>{

line.classList.remove('active');

});

for(let i=0;i<step;i++){

if(dots[i]){

dots[i].classList.add(
'active'
);

}

}

for(let i=0;i<step-1;i++){

if(lines[i]){

lines[i].classList.add(
'active'
);

}

}

}