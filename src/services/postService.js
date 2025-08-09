import axios from "axios";

const connection = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

const getPosts = () => connection.get("/posts/1");

const deletePost = (id) => connection.delete(`/posts/${id}`);

const createPost = (post) => connection.post("/posts", post);

const updatePost = (id, post) => connection.put(`/posts/${id}`, post);

export { getPosts, deletePost, createPost, updatePost };
