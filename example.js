const express = require('express');
const mysql = require('mysql2');

const app = express();
const port = 3000;

// 数据库连接配置
const db = mysql.createConnection({
  host: 'localhost',      // 数据库主机地址
  user: 'root',  // 数据库用户名
  password: 'zzs13531173773', // 数据库密码
  database: 'harmony', // 数据库名
  port: 3306,            // 数据库端口
});

//连接确认
db.connect((err) => {
  if (err) {
    console.error('数据库连接失败:', err.stack);
    return;
  }
  console.log('已连接到数据库');
});

//自己规定端口号
app.get('/api/getData', (req, res) => {
  const markerId = req.query.id;
  console.log(`接收到 markerId: ${markerId}`); // 调试日志
  const sql = 'SELECT id, height, picture FROM mytable WHERE id = ? LIMIT 1';

  //query查询
  db.query(sql, [markerId], (error, results) => {
    if (error) {
      console.error('数据库查询失败:', error.stack);
      res.status(500).send('数据库查询失败');
      return;
    }

    if (results.length > 0) {
      const result = results[0];
      let pictureBase64 = null;

      if (result.picture) {
        pictureBase64 = result.picture.toString('base64');
      }

      res.json({
        id: result.id,
        height: result.height,
        picture: pictureBase64 ? `data:image/jpeg;base64,${pictureBase64}` : null,
      });
    } else {
      res.status(404).send('未找到数据');
    }
  });
});

app.listen(port, () => {
  console.log(`服务器运行在 http://192.168.43.7:${port}`);
});
