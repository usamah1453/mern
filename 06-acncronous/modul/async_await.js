// Fungsi Acync Await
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

  // FUngsi Async Await
}
async function Hidangkan() {
    try {
        const mie = await masakMie("soto");
        console.log("Adik:  " + mie);
    }   catch (error) {
        console.log(error);
    }
}

// jalankan
console.log("Kakak: memcuci piring");
Hidangkan();
console.log("kakak: piring sudah siap!"); 