/****************************** ADD DOG BUTTON ******************************/
const add = document.getElementById('add');
add.addEventListener('click', async () => {
  try {
    const res = await fetch(
      'https://dog.ceo/api/breeds/image/random'
    );
    const data = await res.json();

    const url = data.message; // URL of new dog image

    /*--------------- Get breed (Hint: Parse from URL) ---------------- */
    // Your code here
    const arr = url.split('/');
    const breed = arr[4];

    /*------------ Create new dog card with the url above ------------- */
    /* (use the HTML structure for the current dog image in the index.html
            file to create a new image with the url) */
    // Your code here

    const currentListItemDog = document.createElement('li');
    const currentDogFigure = document.createElement('figure');
    const currentDogImg = document.createElement('img');
    const figcaption = document.createElement('figcaption');
    figcaption.innerText = breed;

    currentDogImg.setAttribute('src', url);
    /* Add the new dog card as a child to the ul in the .gallery element */
    const ul = document.querySelector('ul');
    ul.append(currentListItemDog);
    currentListItemDog.appendChild(currentDogFigure);
    currentDogFigure.appendChild(currentDogImg);
    currentDogFigure.appendChild(figcaption);
  } catch (e) {
    console.log("Couldn't fetch dog :(");
  }
});

/************************** REMOVE FIRST DOG BUTTON **************************/
const removeFirst = document.getElementById('remove-first');
removeFirst.addEventListener('click', () => {
  /*-------------------- Select the first dog card --------------------- */
  const firstDogCard = document.querySelector('ul li');
  /*-------------------- Remove the first dog card --------------------- */
  firstDogCard.remove();
});

/************************** REMOVE LAST DOG BUTTON ***************************/
const removeLast = document.getElementById('remove-last');
removeLast.addEventListener('click', () => {
  /*-------------------- Select the last dog card ----------------------- */
  const lastDogCard = document.querySelector('ul li:last-child');
  /*-------------------- Remove the last dog card ----------------------- */
  // Your code here
  lastDogCard.remove();
});
