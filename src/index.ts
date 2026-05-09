let namaSaya: string = "Dimas";
let username: number = 123456;
let isDead: boolean = false;

const pacarSaya: number | string = "50 broo";



console.log({namaSaya});
console.log({username});
console.log({isDead});
console.log({pacarSaya});


//! CUSTOME DATA TYPE

type TemanType = {
    nama: string,
    isKampret: boolean,
    hutang?: number
}

let temanSaya: TemanType = {
    nama: "Dimas",
    isKampret: true,
    hutang: 1000000
}
console.log({temanSaya});


//! Function
function create(): number{
     return 3;
}

// ! ARROW FUNCTION
const createArrow = (): string => "Hello World";

const result = createArrow();
console.log({result});


console.log(create());


function create3(): void {
  let a = 1;
  let b = 2;
  let c = a + b;
  console.log("hahahahahaha" );
}

create3()


//! function dengan parameter

function add(x:number, y:number): string{
    return `Hasil dari ${x} + ${y} = ${x+y}`;
} 
const resultAdd = add(5, 10);
console.log({resultAdd});



//! Prosessor Type

type CoreCount =  2 | 4 | 6 | 8 | 12 | 16 | 24 | 32 
type CoreName =  "dual core" | "quad core" | "hexa core" | "octa core" | "dodeca core" | "hexadeca core" | "duo core" | "quad core" | "hexa core" | "octa core" | "dodeca core" | "hexadeca core";

type Core = CoreCount | CoreName;

interface IProsessor {
    brand: string;
    baseModel: string;
    modelName: string;
    coreTotal: Core;
    clockSpeed: number;
}

interface Intel extends IProsessor {
   turboBoost?: boolean;
}

interface AMD extends IProsessor {
    precisionBoost?: boolean;
}


function addIntel(processor: Intel): void{
    console.log(`Menambahkan prosessor ${processor.brand} 
        model ${processor.baseModel} 
        generasi ${processor.modelName} 
        dengan core total ${processor.coreTotal}
        dengan clock speed ${processor.clockSpeed} GHz`);
    if(processor.turboBoost){
        console.log("Prosessor ini mendukung Turbo Boost");
    } else {
        console.log("Prosessor ini tidak mendukung Turbo Boost");
    }
}


function addAMD(processor: AMD): void{
    console.log(`Menambahkan prosessor ${processor.brand} 
        model ${processor.baseModel} 
        generasi ${processor.modelName}
        dengan core total ${processor.coreTotal}
        dengan clock speed ${processor.clockSpeed} GHz`);
    if(processor.precisionBoost){
        console.log("Prosessor ini mendukung Precision Boost");
    } else {
        console.log("Prosessor ini tidak mendukung Precision Boost");
    }
}




const intelCoreI5: Intel = {
    brand: "Intel",
    baseModel: "Core i5",
    modelName: "i5-12400",
    clockSpeed: 4,
    coreTotal: 6,
    turboBoost: false
}

const AMDRyzen7 : AMD = {
    brand: "AMD",
    baseModel: "Ryzen 7",
    modelName: "Ryzen 7 5800X",
    clockSpeed: 4.7,
    coreTotal: "hexa core",
    precisionBoost: true
}


addIntel(intelCoreI5);
addAMD(AMDRyzen7);



