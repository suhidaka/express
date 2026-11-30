const express = require('express');
const router = express.Router();


// 接続情報を設定
const{ MongoClient} = require("mongodb");
const uri= "mongodb+srv://shadow252513_db_user:zXCeyZw12IhA6OZ2@cluster0.oygylu1.mongodb.net/";
const client= new MongoClient(uri);
router.get('/', async(req, res) =>{
// データベース、コレクションを指定
const database= client.db('notes');
const notes= database.collection('notes');
// idが１のドキュメントを取得
const query= { id:2};
const note= await notes.findOne(query);
res.json(note);
})
module.exports= router;
