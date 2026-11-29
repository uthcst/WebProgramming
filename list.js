// npm start: lists the available examples
const { scripts } = require('./package.json');
console.log('\nWebProgramming – διαθέσιμα παραδείγματα (τρέχει ένα τη φορά, http://localhost:4000)\n');
for (const name of Object.keys(scripts).filter(n => n !== 'start'))
  console.log('  npm run ' + name.padEnd(34) + scripts[name].replace(/^cd (\S+) && node (.*)$/, '$1/$2'));
console.log('\nΑλλαγή θύρας (μόνο στα express:*): PORT=4001 npm run <όνομα>   (Windows: set PORT=4001 && npm run <όνομα>)\n');
