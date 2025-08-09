const fs = require('fs');

function findConstantFromFile(filename) {
   
    const jsonData = JSON.parse(fs.readFileSync(filename, 'utf8'));
   
    const points = [];
    const k = jsonData.keys.k;
    
   
    for (let key in jsonData) {
        if (key !== 'keys') {
            const x = parseInt(key);
            const base = parseInt(jsonData[key].base);
            const value = jsonData[key].value;
            const y = parseInt(value, base); 
            
            points.push({ x, y });
        }
    }
    
    
    const selectedPoints = points.slice(0, k);
    
    
    let result = 0;
    for (let i = 0; i < selectedPoints.length; i++) {
        let term = selectedPoints[i].y;
        
        for (let j = 0; j < selectedPoints.length; j++) {
            if (i !== j) {
                term *= (0 - selectedPoints[j].x) / (selectedPoints[i].x - selectedPoints[j].x);
            }
        }  
        result += term;
    }
    return Math.round(result);
}
const constantTerm = findConstantFromFile('test_case1.json');
console.log("Secret (C) is:", constantTerm);
const constantTerm1 = findConstantFromFile('test_case2.json');
console.log("Secret (C) is:", constantTerm1);
