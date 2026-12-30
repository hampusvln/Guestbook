// =====================
//       Imports
// =====================

import { Post } from "./types.js";

import { getPosts, removePost } from "./posts.js";

// Create post card
export function createPostCard(post: Post): HTMLLIElement{
    const postCard = document.createElement("li");

    postCard.classList.add("entry");

    postCard.dataset.postId = post.id;

    // Header and author name
    const header = document.createElement("div");

    header.classList.add("entry-header");

    const content = document.createElement("div");

    const author = document.createElement("h3");

    author.textContent = post.name;

    // Message entry
    const message = document.createElement("p");

    message.classList.add("entry-message");

    message.textContent = post.message;

    // Post creation date
    const createdDate = document.createElement("time");

    createdDate.classList.add("entry-date");

    const formattedDate = new Date(post.createdAt).toLocaleDateString("sv-SE");

    createdDate.textContent = `Created: ${formattedDate}`;

    // Delete post button
    const deleteButton = document.createElement("button");

    deleteButton.type = "button";

    deleteButton.textContent = "Delete";

    deleteButton.classList.add("button", "button-danger");

    deleteButton.setAttribute("aria-label", `Delete post: ${post.id}`);

    deleteButton.addEventListener("click", () => {
        const confirmed = window.confirm(`Are you sure you want to delete this post?`);

        if (!confirmed){
            return;
        }

	removePost(post.id);

	renderApp();
    });

    // Appends

    postCard.append(createdDate, deleteButton);

    content.append(author, message);

    header.append(content);

    postCard.append(header);

    return postCard;
}

// total posts counter
export function postCounter(): void {
    const totalPosts = getPosts().length

    const totalPostsElement = 
        document.querySelector("#entry-count");

    if (totalPostsElement){
        totalPostsElement.textContent = String(totalPosts);
    }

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
    postCounter();
}