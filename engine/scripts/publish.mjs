import {copyFile} from 'node:fs/promises';
for(const file of ['AEGIS.html','Motion Lab.html']) await copyFile('dist/'+file,'../public/assets/aegis/'+file);
