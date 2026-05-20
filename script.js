const quotes = [
    {
        quote:"Believe in yourself",
        author:"Unknown"
    },

    {
        quote:"Dream big and work hard",
        author:"APJ Abdul Kalam"
    },

    {
        quote:"Success comes from consistency",
        author:"Unknown"
    }
];

function newQuote(){

    let random = Math.floor(Math.random() * quotes.length);

    document.getElementById("quote").innerHTML =
    quotes[random].quote;

    document.getElementById("author").innerHTML =
    quotes[random].author;
}