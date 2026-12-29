// =====================
//       Imports
// =====================

import { addPost } from "./posts.js";

import { renderApp } from "./render.js";

// =====================
//      Form events
// =====================

// Form error
export function showFormError(message: string): void{

    const formError = 
    document.querySelector<HTMLParagraphElement>(
        "#form-error"
    );

    if (formError) {
        formError.textContent = message;
    }
}

export function initializeFormEvents(): void {

    const nameInput =
        document.querySelector<HTMLInputElement>(
            "#name"
        );

    const messageInput = 
        document.querySelector<HTMLTextAreaElement>(
            "#message"
        );
    
    const form =
        document.querySelector<HTMLFormElement>(
            "#guestbook-form"
        );

    // Form submit
    if (
        form &&
        nameInput &&
        messageInput
    ) {
        form.addEventListener("submit", (event) =>{
            event.preventDefault();

            const name = nameInput.value.trim();
            const message = messageInput.value.trim();

            const newPost = addPost(name, message);

            if (typeof newPost === "string") {
                return showFormError(newPost)
            } else {
                showFormError("");
                renderApp();
                form.reset();
            }
        })
    }

}



