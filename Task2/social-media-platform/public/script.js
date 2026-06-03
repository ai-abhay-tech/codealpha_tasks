let currentUser = null;

/* SHOW REGISTER */

function showRegister(){

    document.getElementById('loginBox').classList.add('hidden');

    document.getElementById('registerBox').classList.remove('hidden');
}

/* SHOW LOGIN */

function showLogin(){

    document.getElementById('registerBox').classList.add('hidden');

    document.getElementById('loginBox').classList.remove('hidden');
}

/* REGISTER */

async function register(){

    const username = document.getElementById('registerUsername').value;

    const email = document.getElementById('registerEmail').value;

    const password = document.getElementById('registerPassword').value;

    const response = await fetch('/register', {

        method:'POST',

        headers:{
            'Content-Type':'application/json'
        },

        body:JSON.stringify({
            username,
            email,
            password
        })
    });

    alert("Registration Successful");

    showLogin();
}

/* LOGIN */

async function login(){

    const email =
    document.getElementById('loginEmail').value;

    const password =
    document.getElementById('loginPassword').value;

    if(email === '' || password === ''){

        alert("Please fill all fields");
        return;
    }

    try{

        const response = await fetch('/login', {

            method:'POST',

            headers:{
                'Content-Type':'application/json'
            },

            body:JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        console.log(data);

        if(data.success){

            currentUser = data.user;

            document.getElementById('authContainer')
            .classList.add('hidden');

            document.getElementById('app')
            .classList.remove('hidden');

            document.getElementById('profileUsername')
            .innerText = currentUser.username;

            loadPosts();

        }else{

            alert(data.message);
        }

    }catch(error){

        console.log(error);

        alert("Server Error");
    }
}

/* LOGOUT */

function logout(){

    location.reload();
}

/* CREATE POST */

async function createPost(){

    const content =
    document.getElementById('postContent').value;

    if(content.trim() === ''){
        return;
    }

    await fetch('/create-post', {

        method:'POST',

        headers:{
            'Content-Type':'application/json'
        },

        body:JSON.stringify({
            user_id:currentUser.id,
            content
        })
    });

    document.getElementById('postContent').value = '';

    loadPosts();
}

/* LOAD POSTS */

async function loadPosts(){

    const response = await fetch('/posts');

    const posts = await response.json();

    let html = '';

    posts.forEach(post => {

        html += `

        <div class="post">

            <div class="post-header">

                <img src="https://i.pravatar.cc/50?u=${post.id}">

                <div>

                    <h3>${post.username}</h3>

                    <small>Recently Posted</small>

                </div>

            </div>

            <p>${post.content}</p>

            <div class="post-actions">

                <button onclick="likePost(${post.id})">
                    Like
                </button>

                <button onclick="commentPost(${post.id})">
                    Comment
                </button>

            </div>

        </div>

        `;
    });

    document.getElementById('posts').innerHTML = html;
}

/* LIKE */

async function likePost(postId){

    await fetch('/like', {

        method:'POST',

        headers:{
            'Content-Type':'application/json'
        },

        body:JSON.stringify({
            post_id:postId,
            user_id:currentUser.id
        })
    });

    alert("Post Liked");
}

/* COMMENT */

async function commentPost(postId){

    const comment = prompt("Enter Comment");

    if(comment == null || comment === ''){
        return;
    }

    await fetch('/comment', {

        method:'POST',

        headers:{
            'Content-Type':'application/json'
        },

        body:JSON.stringify({
            post_id:postId,
            user_id:currentUser.id,
            comment
        })
    });

    alert("Comment Added");
}