//script.js 
//Function to display the pokeball-move.gif 
function displayPokeball-move () {
    //Clear existing content in the image container 
    document.getElementById (image-container).innerHTML='';
    //Get the container where the image will be displayed 
    var imageContainer =document.getElementById ('image-container');
    //Create a new Image element for pokeball-move
    var pokeballmoveImage =new Image ();
    //See the source (file path) for the pokeball-move image
    pokeballmoveImage.src= 'pokemon-move.gif'; //Assuming the pokemon-move image is named "pokeball-move.gif"
    //Set alternative text for the image (for accessibility)
    pokeballmoveImage.alt = 'Pokeball Move';
    //Wheb the pokeball-move image is fully loaded,add it to the image container 
    pokemonMoveImage.onload = function () {
    imageContainer.appendChild (pokeballmoveImage);
    };
}
//Display the love-pokeball.gif initially
displayPokeball ();