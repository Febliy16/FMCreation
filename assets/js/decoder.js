const btn =
document.getElementById(
"decodeBtn"
);

btn.addEventListener(
"click",
decodeData
);

function decodeData(){

const value =
document
.getElementById(
"encodedText"
)
.value.trim();

if(!value){

alert(
"Masukkan kode"
);

return;

}

try{

const data =
decodeOrder(
value
);

renderResult(
data
);

}
catch(err){

alert(
"Kode tidak valid"
);

console.error(err);

}

}

function renderResult(data){

let html =

`

<h2>Data Pemesan</h2>

<table>

<tr>

<td>Nama</td>

<td>${data.customer.nama}</td>

</tr>

<tr>

<td>Alamat</td>

<td>${data.customer.alamat}</td>

</tr>

<tr>

<td>Usia</td>

<td>${data.customer.usia}</td>

</tr>

<tr>

<td>Plat</td>

<td>${data.customer.plat}</td>

</tr>

</table>

<br>

<h2>Pilihan Part</h2>

`;

for(const key in data.parts){

html +=

`

<p>

<b>${key}</b>
:
${data.parts[key]}

</p>

`;

}

document
.getElementById(
"result"
)
.innerHTML =
html;

}