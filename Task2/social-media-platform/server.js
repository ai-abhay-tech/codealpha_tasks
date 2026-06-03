const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

const db = require('./db');

/* REGISTER */

app.post('/register', (req, res) => {

    const { username, email, password } = req.body;

    const sql = `
        INSERT INTO users(username, email, password)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [username, email, password], (err, result) => {

        if(err){
            return res.status(500).send(err);
        }

        res.send("Registered Successfully");
    });
});

/* LOGIN */

app.post('/login', (req, res) => {

    const { email, password } = req.body;

    const sql = `
        SELECT * FROM users
        WHERE email = ? AND password = ?
    `;

    db.query(sql, [email, password], (err, result) => {

        if(err){
            return res.status(500).send(err);
        }

        if(result.length > 0){

            res.json({
                success:true,
                user:result[0]
            });

        }else{

            res.json({
                success:false,
                message:"Invalid Credentials"
            });
        }
    });
});

/* CREATE POST */

app.post('/create-post', (req, res) => {

    const { user_id, content } = req.body;

    const sql = `
        INSERT INTO posts(user_id, content)
        VALUES (?, ?)
    `;

    db.query(sql, [user_id, content], (err, result) => {

        if(err){
            return res.status(500).send(err);
        }

        res.send("Post Created");
    });
});

/* GET POSTS */

app.get('/posts', (req, res) => {

    const sql = `
        SELECT posts.*, users.username
        FROM posts
        JOIN users ON posts.user_id = users.id
        ORDER BY posts.id DESC
    `;

    db.query(sql, (err, result) => {

        if(err){
            return res.status(500).send(err);
        }

        res.json(result);
    });
});

/* LIKE */

app.post('/like', (req, res) => {

    const { post_id, user_id } = req.body;

    const sql = `
        INSERT INTO likes(post_id, user_id)
        VALUES (?, ?)
    `;

    db.query(sql, [post_id, user_id], (err, result) => {

        if(err){
            return res.status(500).send(err);
        }

        res.send("Liked");
    });
});

/* COMMENT */

app.post('/comment', (req, res) => {

    const { post_id, user_id, comment } = req.body;

    const sql = `
        INSERT INTO comments(post_id, user_id, comment)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [post_id, user_id, comment], (err, result) => {

        if(err){
            return res.status(500).send(err);
        }

        res.send("Comment Added");
    });
});

app.listen(3000, () => {

    console.log("Server Running");
});