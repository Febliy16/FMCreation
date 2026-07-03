function encodeOrder(data){

const json =
JSON.stringify(data);

return btoa(
encodeURIComponent(json)
);

}

function decodeOrder(code){

return JSON.parse(
decodeURIComponent(
atob(code)
)
);

}