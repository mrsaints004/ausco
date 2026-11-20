import sharp from 'sharp';
import fs from 'node:fs/promises';
const files=(await fs.readdir('attachments')).filter(x=>/jpe?g$/i.test(x)).sort();
const tiles=await Promise.all(files.map(async(file,i)=>({input:await sharp(await sharp('attachments/'+file).resize(190,165,{fit:'inside',background:'#eeeeee'}).toBuffer()).extend({top:0,bottom:25,left:0,right:0,background:'#fff'}).composite([{input:Buffer.from(`<svg width="190" height="25"><text x="8" y="18" font-size="14">${i+1}: ${file.replace('PHOTO-2026-11-14-','')}</text></svg>`),gravity:'southwest'}]).resize(210,210,{fit:'contain',background:'#fff'}).png().toBuffer(),left:(i%6)*210,top:Math.floor(i/6)*210})));
await sharp({create:{width:1260,height:Math.ceil(files.length/6)*210,channels:3,background:'#ddd'}}).composite(tiles).jpeg().toFile('design/contact-sheet.jpg');
await fs.writeFile('design/image-index.json',JSON.stringify(files,null,2));
