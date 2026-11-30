const express = require('express');
const router = express.Router();


// 接続情報を設定
const{ MongoClient} = require("mongodb");
consturi= "mongodb+srv://shadow252513_db_user:zXCeyZw12IhA6OZ2@cluster0.oygylu1.mongodb.net";
constclient= new MongoClient(uri);
router.get('/', async(req, res) =>{
// データベース、コレクションを指定
constdatabase= client.db('notes');
constnotes= database.collection('notes');
// idが１のドキュメントを取得
constquery= { id:2};
constnote= awaitnotes.findOne(query);
res.json(note);
})
module.exports= router;