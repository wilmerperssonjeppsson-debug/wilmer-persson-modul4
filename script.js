let bilder = [
    "Bilder/hotell1.webp",
    "Bilder/hotell2.webp",
    "Bilder/hotell3.webp"
];


let nummer = 0;

function bytBild() {
    nummer++;
    if (nummer >= bilder.length) {
        nummer = 0;
    }

    document.getElementById("bild").src = bilder[nummer];
}

let bilder2 = [
    "Bilder/mat1.webp",
    "Bilder/mat2.webp",
    "Bilder/mat3.webp"
];

let nummer2 = 0;

function bytBild2() {
    nummer2++;
    if (nummer2 >= bilder2.length) {
        nummer2 = 0;
    }

    document.getElementById("bild2").src = bilder2[nummer2];
}