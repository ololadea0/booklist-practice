
const form = document.querySelector('form');
const table = document.querySelector('table');
const listHeading = document.getElementById('list-heading');
const bookImageInput = document.getElementById('book-image');


bookImageInput.addEventListener('change', getImageInput);

let BookImageDataURL = '';
function getImageInput() {
    const file = bookImageInput.files[0];
    console.log(file);
    if (file)
    {
        const reader = new FileReader();

        reader.onload = function (e) {
            BookImageDataURL = e.target.result;
        }
        reader.readAsDataURL(file)
    }
    else
    {
        displayError("Invalid file");
        document.getElementById('book-image').value = '';

    }
}


let bookCount = 0;

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const title = document.getElementById('book-title').value.trim();
    const author = document.getElementById('book-author').value.trim();
    const isbn = document.getElementById('isbn-number').value.trim();
    getImageInput();

    if (!title || !author || !isbn || !bookImageInput.files.length) 
    {
        displayError('Please fill in all Fields');
        return;
    }

    bookCount++;
    const bookList = document.getElementById('book-list');
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${bookCount}</td>
        <td>${title}</td>
        <td>${author}</td>
        <td>${isbn}</td>
        <td><img src="${BookImageDataURL}" alt="Book Image" width="50px" height="50px"></td>
        <td><i class="bi bi-trash book-delete" style="cursor: pointer;" ></i></td>
    `;

    bookList.appendChild(row);
    table.style.display = 'table';
    listHeading.style.display = 'block';

    displaySuccess('Book added successfully');

    document.getElementById('book-title').value = '';
    document.getElementById('book-author').value = '';
    document.getElementById('isbn-number').value = '';
    document.getElementById('book-image').value = '';


    saveToLocalStorage({
        Title: title,
        Author: author,
        Isbn: isbn,
        Image: BookImageDataURL
    });



});

function saveToLocalStorage(data) {
    let existingBooks = JSON.parse(localStorage.getItem('Books')) || [];
    existingBooks.push(data);
    localStorage.setItem('Books', JSON.stringify(existingBooks));
}


function displayError(errorMessage) {
    const errorContainer = document.getElementById('error-container');
    errorContainer.style.display = 'block';
    errorContainer.innerHTML = errorMessage;
    setTimeout(function () {
        errorContainer.style.display = 'none';
    }, 3000);
}

function displaySuccess(successMessage) {
    const successContainer = document.getElementById('success-container');
    successContainer.style.display = 'block';
    successContainer.innerHTML = successMessage;
    setTimeout(function () {
        successContainer.style.display = 'none';
    }, 3000);
}

document.getElementById('book-list').addEventListener('click', function (e) {

    if (e.target.classList.contains('book-delete'))
    {

        const row = e.target.closest('tr');


        const index = parseInt(row.children[0].textContent - 1);

        let existingBooks = JSON.parse(localStorage.getItem('Books')) || [];

        existingBooks.splice(index, 1);

        localStorage.setItem('Books', JSON.stringify(existingBooks));

        row.remove();


        let bookcount = 0;
        document.querySelectorAll('#book-list tr').forEach(row => {
            bookcount += 1
            row.children[0].textContent = bookcount;
        });

        displaySuccess('Book deleted successfully');

        if (bookCount < 0)
        {
            table.innerHTML = '';
            listHeading.innerHTML = '';
        }

    }
});
