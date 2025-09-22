import React, { useState } from "react";

function Post() {
    const [likes, setLikes] = useState(0);
    const [disLikes, setDisLikes] = useState(0);
    const handleLike = () => {
        setLikes(likes + 1);
    };

    const handleDisLike = () => {
        setDisLikes(disLikes + 1);
    };
    return (
        <div style={{border: "1px solid black", padding: "10px", margin: "10px"}}>
            <p>Học React có khó không?</p>
            <button onClick={handleLike}>👍</button> {likes}
            <button onClick={handleDisLike}>👎</button> {disLikes}
        </div>
    );
  };
export default Post;