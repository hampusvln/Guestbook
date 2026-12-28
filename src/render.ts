// =====================
//       Imports
// =====================

import { Post } from "./types.js";

import { addPost, getPosts } from "./posts.js";

// Create post card
export function createPostCard(post: Post): HTMLLIElement{
    const postCard = document.createElement("li");

    postCard.classList.add("entry");

    postCard.dataset.postId = post.id;

    const header = document.createElement("div");

    header.classList.add("entry-header");

    const content = document.createElement("div");

    const author = document.createElement("h3");

    author.textContent = post.name;

    const message = document.createElement("p");

    message.classList.add("entry-message");

    message.textContent = post.message;

    content.append(author, message);

    header.append(content);

    postCard.append(header);

    return postCard;
}

export function renderPosts(
    postList: Post[] = getPosts()
): void {

    const postListElement = 
        document.querySelector("#entry-list");

    const emptyState = 
        document.querySelector<HTMLElement>(
            "#empty-state"
        );

    if (!postListElement || !emptyState) {
        return;
    }

    emptyState.hidden = postList.length > 0;

    postListElement.replaceChildren();

    postList.forEach((post) => {
        const postCard = createPostCard(post);

        postListElement.append(postCard);
    });
}

export function renderApp(): void{
    renderPosts();
}