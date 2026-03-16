const loadPost = () => {
    const url = "https://jsonplaceholder.typicode.com/posts";
    fetch(url)
        .then(res => res.json())
        .then(data => {
            // console.log(data)
            displayPosts(data)
    })
}

// {
//     "userId": 6,
//     "id": 54,
//     "title": "sit asperiores ipsam eveniet odio non quia",
//     "body": "totam corporis dignissimos\nvitae dolorem ut occaecati accusamus\nex velit deserunt\net exercitationem vero incidunt corrupti mollitia"
// }


const displayPosts = (posts) => {
    // get the container
    const postContainer = document.getElementById("post-container")
    postContainer.innerHTML = "";
    posts.forEach(post => {
        // create element
        const postCard = document.createElement("div");
        postCard.innerHTML = `<div class="post-card">
        <h2>${post.title}</h2>
        <p>
          ${post.body}
        </p>
      </div>
        
        `
        // append child
        postContainer.append(postCard);
        
        
    });

    
}

loadPost();

