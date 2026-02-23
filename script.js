const btn = document.getElementById('btn')


btn.addEventListener("click", async () => {
    try {
        const movieName = document.getElementById("movie_name").value
        const result = document.getElementById("movie_container")

        const response = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=e3c71dd8a6889e864c54e0ec2f3cef42&query=${movieName}`)

        if (movieName === "") {
            return alert("Please Enter Movie Name")
        }
        const data = await response.json()


        result.innerHTML = `
        <img src="https://image.tmdb.org/t/p/w300${data.results[0].poster_path}">
        <h2>${data.results[0].title}</h2>
        <p>${data.results[0].release_date}</p>
        <p>${data.results[0].overview}</p `
        
        console.log(data)




    }
    catch (err) {
        console.log(err);


    }


})