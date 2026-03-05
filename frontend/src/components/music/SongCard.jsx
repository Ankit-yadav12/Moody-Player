
const SongCard = ({ song }) => {

    const { title, artist, url } = song;
    console.log(url);



    return (
        <div className='w-auto bg-amber-400'>
            <h1>{title}</h1>
            <p>{artist}</p>
            <audio src={url} controls ></audio>
            <button>play</button>
        </div>
    )
}

export default SongCard
