// memasak mie
function masakMie(rasa, callback) {
    console.log("adik memasak mie rasa " + rasa);
    setTimeout(() => {
        callback("mie rasa " + rasa + " sudah matang");
    }, 5000);
}
// menghidangkan mie - callback
function hidangMie(mie) {
    console.log("Adik:  " + mie);
}

//jalankan 
console.log("Kakak: memcuci piring");
masakMie("soto");
console.log("kakak: piring sudah siap!");