import { useState } from "react";

function LikeButton() {
  const [likes, setLikes] = useState(0);

  return (
    <div>
      <p>Likes: {likes}</p>

      <button onClick={() => setLikes(likes + 1)}>
        Like 👍
      </button>

      <button onClick={() => setLikes(0)}>
        Reset 🔄
      </button>

      <button onClick={() => setLikes(likes - 1)}>
        dislike 👍
      </button>
    </div>
  );
}

export default LikeButton;