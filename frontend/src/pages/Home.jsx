import { useState } from "react";
import MoodDetector from "../components/mood/MoodDetector";
import RecommendedSongs from "../components/music/RecommendedSongs";

const Home = () => {
    const [songs, setSongs] = useState([]);

    return (
        <div>
            < MoodDetector setSongs={setSongs} />
            <RecommendedSongs songs={songs} />
        </div>

    )
}

export default Home
