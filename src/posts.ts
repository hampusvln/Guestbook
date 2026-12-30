// =====================
//       Imports
// =====================

import { Post } from "./types.js";

// =====================
//        Post 
// =====================

export const posts: Post[] =[];

// add post
export function addPost(
    name: string,
    message: string
): Post | string {

    const validationError = validatePost(
        name,
        message
    );

    if (validationError !== null) {
        console.log(validationError);
        return validationError;
    }

    const post: Post = {
        id: crypto.randomUUID(),
        name: name.trim(),
        message: message.trim(),
        createdAt: new Date().toISOString()
    };

    posts.push(post);

    console.log("Posted new message");

    return post;
}

// get all posts
export function getPosts(): Post[] {
    return posts;
}

// Validation for posts
export function validatePost(
    name: string,
    message: string
): string | null {
    if (name.trim() === "") {
        return "Name cannot be empty!";
    }

    if (name.trim().length > 80) {
        return "Name cannot exceed 80 characters!";
    }

    if (message.trim() === "") {
        return "Message cannot be empty!"
    }

    if (message.trim().length > 500) {
        return "Message cannot exceed 500 characters!";
    }

    return null;
}

// Remove post
export function removePost(id: string): void {
    const index = posts.findIndex((post) => post.id === id);

    if (index === -1) {
        console.log("Post not found!");
        return;
    }

    posts.splice(index, 1);
}