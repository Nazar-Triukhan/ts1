import { concatenation } from "./concatenation";
const inputRef = document.querySelector('input');
const btnRef = document.querySelector('button');
if (inputRef && btnRef) {
    btnRef.addEventListener('click', () => {
        concatenation(inputRef.value, 'hello ');
    });
}
