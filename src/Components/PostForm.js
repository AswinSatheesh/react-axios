import React, { useEffect, useState } from "react";
import "../index.css";
import { createPost } from "../services/postService";
import { updatePost } from "../services/postService";

export default function PostForm({
  post,
  setPost,
  editingpost,
  setEditingPost,
}) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    if (editingpost) {
      setTitle(editingpost.title);
      setBody(editingpost.body);
    } else {
      setTitle("");
      setBody("");
    }
  }, [editingpost]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (editingpost) {
      editPost();
    } else {
      addPost();
    }
    setTitle("");
    setBody("");
    setEditingPost(null);
  };

  const addPost = () => {
    createPost({ title, body })
      .then((res) => {
        setPost([...post, res.data]);
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const editPost = () => {
    updatePost(editingpost.id, { title, body })
      .then((response) => {
        setPost(
          post.map((ps) => (ps.id === editingpost.id ? response.data : post))
        );
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <form onSubmit={handleSubmit} className="sample">
      <div>Title</div>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        type="text"
      ></input>

      <div>Body</div>
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
      ></textarea>

      <div>
        <div></div>
        <div>
          <button type="submit">
            {editingpost ? "Edit Post" : "Add Post"}
          </button>
        </div>
      </div>
    </form>
  );
}
