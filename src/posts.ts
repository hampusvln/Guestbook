// =====================
//       Imports
// =====================

import { Post } from "./types";

// =====================
//        ????
// =====================

export const posts: Post[] =[];

export function addPost(
    id: string,
    name: string,
    message: string,
    createdAt: string,
): Post | undefined {

    const post: Post = {
        id: crypto.randomUUID(),
        name: name,
        message: message,
        createdAt: new Date().toISOString()
    };

    posts.push(post);

    console.log("Posted new message");

    return post;
}

export function getPosts(): Post[] {
    return posts;
}