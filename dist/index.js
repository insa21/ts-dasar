"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let namaSaya = "Dimas";
let username = 123456;
let isDead = false;
const pacarSaya = "50 broo";
console.log({ namaSaya });
console.log({ username });
console.log({ isDead });
console.log({ pacarSaya });
let temanSaya = {
    nama: "Dimas",
    isKampret: true,
    hutang: 1000000
};
console.log({ temanSaya });
//! Function
function create() {
    return 3;
}
// ! ARROW FUNCTION
const createArrow = () => "Hello World";
const result = createArrow();
console.log({ result });
console.log(create());
function create3() {
    let a = 1;
    let b = 2;
    let c = a + b;
    console.log("hahahahahaha");
}
create3();
//! function dengan parameter
function add(x, y) {
    return `Hasil dari ${x} + ${y} = ${x + y}`;
}
const resultAdd = add(5, 10);
console.log({ resultAdd });
function addIntel(processor) {
    console.log(`Menambahkan prosessor ${processor.brand} 
        model ${processor.baseModel} 
        generasi ${processor.modelName} 
        dengan core total ${processor.coreTotal}
        dengan clock speed ${processor.clockSpeed} GHz`);
    if (processor.turboBoost) {
        console.log("Prosessor ini mendukung Turbo Boost");
    }
    else {
        console.log("Prosessor ini tidak mendukung Turbo Boost");
    }
}
function addAMD(processor) {
    console.log(`Menambahkan prosessor ${processor.brand} 
        model ${processor.baseModel} 
        generasi ${processor.modelName}
        dengan core total ${processor.coreTotal}
        dengan clock speed ${processor.clockSpeed} GHz`);
    if (processor.precisionBoost) {
        console.log("Prosessor ini mendukung Precision Boost");
    }
    else {
        console.log("Prosessor ini tidak mendukung Precision Boost");
    }
}
const intelCoreI5 = {
    brand: "Intel",
    baseModel: "Core i5",
    modelName: "i5-12400",
    clockSpeed: 4,
    coreTotal: 6,
    turboBoost: false
};
const AMDRyzen7 = {
    brand: "AMD",
    baseModel: "Ryzen 7",
    modelName: "Ryzen 7 5800X",
    clockSpeed: 4.7,
    coreTotal: "hexa core",
    precisionBoost: true
};
addIntel(intelCoreI5);
addAMD(AMDRyzen7);
//# sourceMappingURL=index.js.map