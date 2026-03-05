


const api = () => {
    var url = "http://localhost:3000/songs"

    const songs = fetch(url )

    return songs;
}

export default api
