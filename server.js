var express = require('express');
var app = express();

// set port (Heroku sẽ tự cấp PORT)
var port = process.env.PORT || 8080;

// dùng EJS
app.set('view engine', 'ejs');

// cho phép load css/js/img trong thư mục public
app.use(express.static(__dirname + '/public'));

// route trang chủ
app.get('/', function(req, res) {
    res.render('index');  // tự tìm views/index.ejs
});

// chạy server
app.listen(port, function() {
    console.log('Our app is running on http://localhost:' + port);
});
