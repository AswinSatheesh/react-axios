import React, { useEffect, useState } from "react";
import { getPosts } from "../services/postService";
import PostForm from "./PostForm";

export default function Posts() {
  const [posts, setPost] = useState([]);
  const [editingpost, setEditingPost] = useState(null);
  useEffect(() => {
    // console.log("Loading Post api");
    getPosts()
      .then((result) => {
        console.log(result);
        setPost(result.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const startEditing = (post) => {
    setEditingPost(post);
  };

  return (
    <div>
      <PostForm
        post={posts}
        setPost={setPost}
        editingpost={editingpost}
        setEditingPost={setEditingPost}
      />
      <ul>
        <li>{posts.title}</li>
        <button
          onClick={() => {
            startEditing(posts);
          }}
        >
          Edit
        </button>
      </ul>
    </div>
  );
}
