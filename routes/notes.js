varexpress= require('express');
varrouter= express.Router();
// 接続情報を設定
const{ MongoClient} = require("mongodb");
consturi= "mongodb+srv://koh:kohtaroh01xxx@cluster0.y5uxhta.mongodb.net/food?retryWrites=true&w=majority ";
constclient= newMongoClient(uri);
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