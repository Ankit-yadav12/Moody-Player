import React from 'react'
import SongCard from './SongCard'

const RecommendedSongs = ({ songs }) => {

    const playlist = songs.map((song) => <SongCard key={song.title} song={song} />);


    return (
        <>
            <div>RecommendedSongs</div>
            <div>
                {playlist}
            </div>
        </>
    );
}

export default RecommendedSongs
