const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.json({ mesaj: "Jenkins ve GitHub Otomasyonu Başarıyla Çalışıyor! Versiyon 2.0" });
});

app.listen(4000, () => {
    console.log("API 4000 portunda çalışıyor.");
});