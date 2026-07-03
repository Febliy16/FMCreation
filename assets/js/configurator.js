const PARTS = [

{
id:"bumper_depan",
title:"Bumper Depan",
options:[
{
code:"BD01",
name:"JDM Style",
img:"assets/images/dummy1.jpg"
},
{
code:"BD02",
name:"ODM Style",
img:"assets/images/dummy2.jpg"
},
{
code:"BD03",
name:"Sport Style",
img:"assets/images/dummy3.jpg"
}
]
},

{
id:"bumper_kanan",
title:"Bumper Samping Kanan",
options:[
{
code:"BK01",
name:"Type A",
img:"assets/images/dummy1.jpg"
},
{
code:"BK02",
name:"Type B",
img:"assets/images/dummy2.jpg"
},
{
code:"BK03",
name:"Type C",
img:"assets/images/dummy3.jpg"
}
]
},

{
id:"bumper_kiri",
title:"Bumper Samping Kiri",
options:[
{
code:"BL01",
name:"Type A",
img:"assets/images/dummy1.jpg"
},
{
code:"BL02",
name:"Type B",
img:"assets/images/dummy2.jpg"
},
{
code:"BL03",
name:"Type C",
img:"assets/images/dummy3.jpg"
}
]
},

{
id:"bumper_belakang",
title:"Bumper Belakang",
options:[
{
code:"BB01",
name:"Type A",
img:"assets/images/dummy1.jpg"
},
{
code:"BB02",
name:"Type B",
img:"assets/images/dummy2.jpg"
},
{
code:"BB03",
name:"Type C",
img:"assets/images/dummy3.jpg"
}
]
},

{
id:"pengaman_kabin",
title:"Pengaman Kabin",
options:[
{
code:"PK01",
name:"Chrome",
img:"assets/images/dummy1.jpg"
},
{
code:"PK02",
name:"Black",
img:"assets/images/dummy2.jpg"
},
{
code:"PK03",
name:"Premium",
img:"assets/images/dummy3.jpg"
}
]
},

{
id:"acc_head",
title:"Acc Head",
options:[
{
code:"AH01",
name:"Basic",
img:"assets/images/dummy1.jpg"
},
{
code:"AH02",
name:"Premium",
img:"assets/images/dummy2.jpg"
},
{
code:"AH03",
name:"Ultimate",
img:"assets/images/dummy3.jpg"
}
]
}

];

const selectedParts = {};

const container =
document.getElementById(
"partsContainer"
);

PARTS.forEach(part=>{

const section =
document.createElement("div");

section.className =
"part-group";

section.innerHTML =

`
<h3 class="part-title">
${part.title}
</h3>

<div
class="option-slider"
data-slider="${part.id}">

${[...part.options, ...part.options, ...part.options].map(opt=>`

<div
class="option-card"
data-part="${part.id}"
data-code="${opt.code}">

<div class="selected-badge">

✓ Dipilih

</div>

<img src="${opt.img}">

<h4>${opt.name}</h4>

<p>${opt.code}</p>

</div>

`).join("")}

</div>
`;

container.appendChild(section);

if(
typeof initCarousel ===
"function"
){

    setTimeout(
    initCarousel,
    300
    );

}

});

document.addEventListener(
"click",
e=>{

const card =
e.target.closest(
".option-card"
);

if(!card) return;

const part =
card.dataset.part;

document
.querySelectorAll(
`[data-part="${part}"]`
)
.forEach(el=>{

el.classList.remove(
"selected"
);

});

card.classList.add(
"selected"
);

const slider =
card.closest(
".option-slider"
);

if(slider){

    slider.dataset.selected =
    "true";

}

selectedParts[part] =
card.dataset.code;

updateProgress();

}
);

function updateProgress(){

const total =
PARTS.length;

const selected =
Object.keys(
selectedParts
).length;

const percent =
Math.floor(
(selected/total)*100
);

document
.getElementById(
"progressFill"
)
.style.width =
percent+"%";

document
.getElementById(
"progressText"
)
.innerText =
percent+"%";

if(selected===total){

document
.getElementById(
"nextToCustomer"
)
.classList.remove(
"hidden"
);

}

summaryBar.classList.remove(
"hidden"
);

summaryCount.innerText =
`${selected}/${total} Part Dipilih`;

let html = "";

PARTS.forEach(part=>{

html += `

<div class="summary-item">

    <div class="summary-label">

        ${part.title}

    </div>

    <div class="summary-value">

        ${
        selectedParts[part.id]
        || "Belum dipilih"
        }

    </div>

</div>

`;

});

summaryContent.innerHTML =
html;

}

document
.getElementById(
"nextToCustomer"
)
.addEventListener(
"click",
()=>{

showStep(3);

}
);

const generateBtn =
document.getElementById(
"generateBtn"
);

generateBtn.addEventListener(
"click",
generateOrder
);

function generateOrder(){

if(
Object.keys(selectedParts).length
!== PARTS.length
){

alert(
"Lengkapi semua pilihan part terlebih dahulu"
);

return;

}

const nama =
document.getElementById(
"nama"
).value.trim();

const alamat =
document.getElementById(
"alamat"
).value.trim();

const usia =
document.getElementById(
"usia"
).value.trim();

const plat =
document.getElementById(
"plat"
).value.trim();

if(
!nama ||
!alamat ||
!usia ||
!plat
){

alert(
"Lengkapi data diri"
);

return;

}

generateBtn.classList.add(
"generating"
);

generateBtn.innerText =
"MEMPROSES...";

setTimeout(()=>{

const payload = {

customer:{

nama,
alamat,
usia,
plat

},

parts:selectedParts,

timestamp:
Date.now(),

random:
Math.random()
.toString(36)
.substring(2)

};

const code =
encodeOrder(
payload
);

localStorage.setItem(
"lastOrder",
code
);

document
.getElementById(
"generatedCode"
)
.innerText =
code;

showStep(4);

generateBtn.classList.remove(
"generating"
);

generateBtn.innerText =
"Generate Pesanan";

const waBtn =
document.getElementById(
"sendWhatsapp"
);

waBtn.classList.remove(
"hidden"
);

waBtn.onclick = ()=>{

const message =
encodeURIComponent(
code
);

window.open(
`https://wa.me/6287897139044?text=Jangan Hapus Pesan Ini dan Langsung Kirim ${message}`,
"_blank"
);

};

},2000);

}

const drawer =
document.getElementById(
"summaryDrawer"
);

const toggleBtn =
document.getElementById(
"toggleSummary"
);

toggleBtn.addEventListener(
"click",
()=>{

drawer.classList.toggle(
"show"
);

if(
drawer.classList.contains(
"show"
)
){

toggleBtn.innerHTML =
"✕";

}else{

toggleBtn.innerHTML =
"▼";

}

}
);