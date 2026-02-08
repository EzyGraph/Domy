class Book {
    constructor(
        title,
        author,
        year,
        pages,
        adaptCine,
        adaptTv
    ) {
        //properties
        this.title = title;
        this.author = author;
        this.year = year;
        this.pages = pages;
        this.adaptCine = adaptCine;
        this.adaptTv = adaptTv;
        }
        //methods
        adaptedForCine() {
            if (this.adaptCine){
                return "Yes";
            } else {
                return "No";
            }
        }

        adaptedForTv() {
            if (this.adaptTv){
                return "Yes";
            } else {
                return "No";
            }
        }
}

/*
 * Se a classe Book estivesse em um arquivo externo, importava usando:
 * import Book from "./arquivo.js";
 */

const hobbit = new Book (
    "The Hobbit",
    "J.R.R. Tolkien",
    1937,
    310,
    true,
    false
);

const miserable = new Book (
    "Les Miserables",
    "Victor Hugo",
    1862,
    1500,
    true,
    true
);

const content = `
<main>
<article id="hobMovieId">
<h1>Book &#10147; ${hobbit.title}</h1>
<ul>
<li>Author &#10147; ${hobbit.author}</li>
<li>Year &#10147; ${hobbit.year}</li>
<li>Pages &#10147; ${hobbit.pages}</li>
<li>Adapted for Film &#10147; ${hobbit.adaptedForCine()}</li>
<li>Adapted for TV series &#10147; ${hobbit.adaptedForTv()}</li>
<ul>
</article>

<aside>
<img id="hob-poster" src = "./img/the_hobbit_poster.jpg">
<img id="book-poster" src = "./img/the_hobbit_book.jpg">
<button class="swap-img">Swap Posters</button>
</aside>

<button class="hide_desc">Hide Description</button>

</main>
`;

const sinopse = "This is the epic journey of a hobbit with his dwarves companions. Together, they must overcome some challenges and escape from hordes of a variety of creatures. However, they're not alone."

//document.body.innerHTML = posterHobbit;
document.body.innerHTML = content;

const main = document.querySelector(".maincontent");

const newArticle = document.createElement("article")
newArticle.classList.add("filme")
newArticle.setAttribute("id", "supermovie")
newArticle.innerHTML = sinopse;

main.append(newArticle);



const button = document.querySelector('.hide_desc');

button.addEventListener("click", (event) => {
    //console.log(event);
    document.querySelector(".filme").style.visibility === "hidden" ? //sinopse hidden,
    document.querySelector(".filme").style.visibility = "visible" ://if visible,
    document.querySelector(".filme").style.visibility = "hidden";// and hidden if oposite

    button.innerText === "Show Description" ?
    button.innerText = "Hide Description" :
    button.innerText = "Show Description";
})

const imgButton = document.querySelector(".swap-img");

imgButton.addEventListener("click", (event) => {
    document.querySelector("#hob-poster").style.display === "none" ?     document.querySelector("#hob-poster").style.display = "block" :
    document.querySelector("#hob-poster").style.display = "none";

    document.querySelector("#book-poster").style.display === "block" ?     document.querySelector("#book-poster").style.display = "none" :
    document.querySelector("#book-poster").style.display = "block";

});

