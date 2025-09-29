function getPost() {
    fetch("https://dog.ceo/api/breeds/image/random")
        .then((res) => {
            return res.json();
        }).then((data) => {
            console.log(data);
        }).catch((error) => {
            console.log("ERROR:", error);
        });
}

getPost();






fetch('https://jsonplaceholder.typicode.com/posts')
    .then((response) => {
        return response.json();
    }).then((data) => {
        console.log(data);
    }).catch((err) => {
        console.log('Error:', err);
    });