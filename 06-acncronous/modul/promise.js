// memasak mie
function masakMie(rasa) {
    console.log("adik memasak mie rasa " + rasa);
  return new Promise((resolve, reject) => {
      setTimeout(() => {
          if (rasa) {

            resolve("mie rasa " + rasa + " sudah matang");
          }else {
            reject ("gagal memasak mie");
          }
      }, 5000);
  })

}

//jalankan 
console.log("Kakak: memcuci piring");
masakMie("soto").then((mie) => {console.log("Adik:  " + mie);})
console.log("kakak: piring sudah siap!");