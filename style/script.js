// const film_card =document.querySelectorAll('.film_card');
//  film_card.addEventListener('click', ()=>{
//     film_card.style.transform = `scale(30)deg`
// })

// const film_cards = document.querySelectorAll('.film_card');

// film_cards.forEach(card => {
//   window.addEventListener('scroll', () => {
//     card.style.transform = `rotate(${360}deg, ${360}deg )`; 
//   });
// })


    // const film_cards = document.querySelectorAll('.film_card');

    // film_cards.forEach(card => {
    // function rec() {
    //     window.addEventListener('scroll', () => {
    //     card.style.transform = "rotate(360deg)";
    //     setTimeout(() => {
    //         rec()
    //     }, 2000);
    // });
    // }
    // });
    
//     const film_cards = document.querySelectorAll('.film_card');

// film_cards.forEach(card => {
//   window.addEventListener('scroll', () => {
//     card.style.transform = "rotate(360deg)";

//     setTimeout(() => {
//       card.style.transform = "rotate(0deg)";
//     }, 2000);
//   });
// });



// const film_cards = document.querySelectorAll('.film_card');

// film_cards.forEach(card => {
//   // set transition speed with JS
//   card.style.transition = "transform 7s ease"; // 4 seconds = slow

//   window.addEventListener('scroll', () => {
//     card.style.transform = "rotate(160deg)";

//     setTimeout(() => {
//       card.style.transform = "rotate(0deg)";
//     }, 2000);
//   });
// });


const film_cards = document.querySelectorAll('.film_card');
let rotated = false; // stops repeated rotations

film_cards.forEach(card => {
  card.style.transition = "transform 3s ease";
});

window.addEventListener('scroll', () => {
  if (!rotated && window.scrollY > 10) {   // first scroll down
    film_cards.forEach(card => {
      card.style.transform = "rotate(360deg)";
    });

    rotated = true; // stop future rotations
  }
});