let btn = document.getElementById("btn");
let fileInput = document.getElementById("fileInput");
btn.addEventListener("click", function () {
    fileInput.click();
});

fileInput.addEventListener("change", function (dets) {
    const file = dets.target.files[0];
    if (file) {
        btn.textContent = file.name;
    }
});

