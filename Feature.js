const cons = console.log
const names = ["Ellie", "Charlotte", "Scarlett"];

for (let i = 0; i < names.length; i++) {
    cons(`Name ${i}: ${names[i]}${i === names.length - 1 ? "." : ","}`);
}