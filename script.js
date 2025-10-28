const jokeBtn = document.getElementById("get-joke-btn");
let jokeText = document.querySelector("p");
jokeBtn.addEventListener("click", function(){
    let xhr = new XMLHttpRequest;
    xhr.open("GET","https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=single",true);
    xhr.onload =  function(){
        if(this.status == 200){
            let response = JSON.parse(this.responseText);
            const jokes = response.joke;
            jokeText.textContent = jokes;
            
        }
    }
    xhr.send()
    // getJoke()
})

// async function getJoke(){
//     try {
//         let url = await fetch("https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=single")
//         if(!url.ok){
//             throw new Error("unexpected error occur");
            
//         }
//         let data = await url;
//         console.log(data);
        
//     } catch (error) {
        
//     }
// }