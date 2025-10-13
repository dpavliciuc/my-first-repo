const cons = console.log
const names = ["Nick", "Scarlett", "James"];

for (let i = 0; i < names.length; i++) {
    cons(`Name ${i}: ${names[i]}${i === names.length - 1 ? "." : ","}`);
}