async function searchMovie() {
      const title = document.getElementById("movieInput").value;
      const apiKey = "27277b9b";
      const url = `https://www.omdbapi.com/?t=${encodeURIComponent(title)}&apikey=${apiKey}`;

      const response = await fetch(url);
      const data = await response.json();

      if (data.Response === "True") {
        document.getElementById("movieCard").innerHTML = `
          <h2>${data.Title}</h2>
          <h3>${data.Year}</h3>
          <img src="${data.Poster}" alt="Poster de ${data.Title}">
          <p>${data.Plot}</p>
        `;
      } else {
        document.getElementById("movieCard").innerHTML = `<p>❌ No se encontró la película.</p>`;
      }
    }