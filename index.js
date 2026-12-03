const nilai = [90, 80, 95, 70, 75]

let max = 0
let min = 0
let avg = 0

for (let i = 0; i < 5; i++) {
    if (nilai[i] > max) {
        max = nilai[i]
    }

    if (i == 0 || nilai[i] < min) {
        min = nilai[i]
    }

    avg = avg + nilai[i]
}

avg = avg/5

console.log(max)
console.log(min)
console.log(avg)