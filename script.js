async function get_jokes() {
    try {
        let jokes = await Promise.any([
            fetch("https://official-joke-api.appspot.com/jokes/random"),
            fetch("https://geek-jokes.sameerkumar.website/api?format=json"),
            fetch("https://icanhazdadjoke.com/slack")
        ])

        let data = await jokes.json()

        if (data.setup && data.punchline) {
            joke.textContent = data.setup + " " + data.punchline
            console.log(data.setup + " " + data.punchline)
        }
        else if (data.joke) {
            joke.textContent = data.joke
            console.log(data.joke)
        }
        else if (data.attachments) {
            joke.textContent = data.attachments[0].text
            console.log(data.attachments[0].text)
        }
    }
    catch (err) {
        console.log(err)
    }
}

async function get_quotes() {
    try {
      
        let quotes = await Promise.any([
            fetch("https://quotesapi.prayushadhikari.com.np/api/quotes/random"),
            fetch("https://api.animechan.io/v1/quotes/random"),
            
        ]);


        let qdata = await quotes.json();

        joke.innerHTML = `"${qdata.data.content}"<br><br>--- ${qdata.data.character.name}`;
        // console.log(qdata)

    } catch (error) {
        console.log(error);
    }
}

let joke = document.querySelector(".joke")
let btn = document.querySelector(".btn")
let generate = document.getElementById("gen")
copy = document.body.querySelector(".copy")
quotes = document.body.querySelector(".quote")

generate.addEventListener("click", () => {
    get_jokes()
})

copy.addEventListener("click", () => {
    navigator.clipboard.writeText(joke.innerHTML)
    copy.textContent = "Copied !"
    setTimeout(() => {
        copy.textContent = "Copy"
    }, 1000)
})


quotes.addEventListener("click", () => {
    get_quotes()
})

copy.addEventListener("click", () => {
    navigator.clipboard.writeText(joke.innerHTML)
    copy.textContent = "Copied !"
    setTimeout(() => {
        copy.textContent = "Copy"
    }, 1000)
})

btn.addEventListener("click", () => {
    const message = joke.innerText;
    window.open(
        `https://wa.me/919128341458?text=${encodeURIComponent(message)}`,
        "_blank"
    );
});