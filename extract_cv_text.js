const fs = require('fs');
const pdf = require('pdf-parse');
const path = require('path');

const pdfPath = path.resolve('Sradhanjali_Panigrahi_cv.pdf');
const dataBuffer = fs.readFileSync(pdfPath);

pdf(dataBuffer).then(function (data) {
    fs.writeFileSync('clean_cv.txt', data.text);
}).catch(function (error) {
    console.error(error);
    process.exit(1);
});
