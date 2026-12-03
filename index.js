const nilai = [90, 80, 95, 70, 75]

let max = 0
let min = 0
let avg = 0
let i = 0

while (i < nilai.length) {
    if (nilai[i] > max) {
        max = nilai[i]
    }

    if (i == 0 || nilai[i] < min) {
        min = nilai[i]
    }

    avg = avg + nilai[i]

    i++
}

avg = avg/i

console.log(max)
console.log(min)
console.log(avg)