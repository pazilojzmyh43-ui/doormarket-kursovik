"use strict";

// ЛР 3 / практикум 6: сообщаем о несовпадении паролей до отправки формы.
const registrationForm = document.querySelector("#registration-form");
const password = registrationForm.elements.password1;
const confirmation = registrationForm.elements.password2;

function checkPasswordConfirmation() {
    const mismatch = confirmation.value !== "" && confirmation.value !== password.value;
    confirmation.setCustomValidity(mismatch ? "Пароли не совпадают." : "");
}

password.addEventListener("input", checkPasswordConfirmation);
confirmation.addEventListener("input", checkPasswordConfirmation);
registrationForm.addEventListener("submit", (event) => {
    checkPasswordConfirmation();
    if (!confirmation.reportValidity()) {
        event.preventDefault();
    }
});
