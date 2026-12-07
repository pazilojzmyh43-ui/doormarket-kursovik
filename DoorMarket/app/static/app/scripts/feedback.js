"use strict";

// СР по теме 5: меняем цвет кнопки и фон полей и восстанавливаем исходные стили.
const feedbackForm = document.querySelector(".feedback-form");
const feedbackButton = feedbackForm.querySelector('button[type="submit"]');

feedbackButton.addEventListener("mouseenter", () => {
    feedbackButton.style.color = "#ffe29c";
});
feedbackButton.addEventListener("mouseleave", () => {
    feedbackButton.style.removeProperty("color");
});

for (const field of feedbackForm.querySelectorAll('input[type="text"], input[type="email"], textarea, select')) {
    field.addEventListener("focus", () => {
        field.style.backgroundColor = "#fff0c9";
    });
    field.addEventListener("blur", () => {
        field.style.removeProperty("background-color");
    });
}
