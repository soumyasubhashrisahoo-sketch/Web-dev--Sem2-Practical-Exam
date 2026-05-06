import React, { useState } from "react";

function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button 
      className="like-button"
      onClick={() => setLiked(!liked)}
    >
      <span className="heart">
        {liked ? "❤️" : "🤍"}
      </span>

      <span className="text">
        {liked ? "You clicked the heart button" : "Click it"}
      </span>
    </button>
  );
}

export default LikeButton;                   