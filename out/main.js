"use strict";
const userId = document.getElementById('userId');
const include = document.getElementById('include');
const exclude = document.getElementById('exclude');
const searchBtn = document.getElementById('searchBtn');
searchBtn.addEventListener('click', function () {
    console.log(userId.value);
    console.log(include.value);
    console.log(exclude.value);
});
