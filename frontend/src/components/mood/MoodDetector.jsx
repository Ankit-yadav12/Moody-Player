import { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import axios from "axios";

const MoodDetector = ({ onMoodDetected, setSongs }) => {
    const videoRef = useRef(null);
    const [loading, setLoading] = useState(true);
    const [mood, setMood] = useState("Not detected");

    useEffect(() => {
        loadModels();
    }, []);

    const loadModels = async () => {
        const MODEL_URL = "/models";

        await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
        await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);

        startVideo();
    };

    const startVideo = async () => {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        videoRef.current.srcObject = stream;
        setLoading(false);
    };

    const detectMood = async () => {
        if (!videoRef.current) return;

        const detection = await faceapi
            .detectSingleFace(
                videoRef.current,
                new faceapi.TinyFaceDetectorOptions()
            )
            .withFaceExpressions();

        if (detection?.expressions) {
            const expressions = detection.expressions;

            const detectedMood = Object.keys(expressions).reduce((a, b) =>
                expressions[a] > expressions[b] ? a : b
            );

            setMood(detectedMood);

            axios.get(`http://localhost:3000/songs?mood=${mood}`)
                .then(response => {
                    setSongs(response.data.songs);
                    console.log("songs fetched successfully");
                })

            if (onMoodDetected) {
                onMoodDetected(detectedMood);
            }
        } else {
            setMood("No face detected");
        }
    };

    return (
        <div className="flex flex-col items-center gap-4">

            {loading && <p>Loading AI models...</p>}

            {/* Video Container */}
            <div className="relative">
                {/* 👇 Mood Overlay */}
                <div className="absolute top-2 left-2 bg-black bg-opacity-70 text-white px-3 py-1 rounded-lg text-sm">
                    Mood: {mood}
                </div>

                <video
                    ref={videoRef}
                    autoPlay
                    muted
                    width="320"
                    height="240"
                    className="rounded-lg border"
                />
            </div>

            {/* 👇 Detect Button */}
            <button
                onClick={detectMood}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
                Detect Mood
            </button>
        </div>
    );
};

export default MoodDetector;
