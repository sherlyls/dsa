// fungsi untuk menghitung jumlah nilai pertama sampai akhir

// cara 1
function addUpTo(n) {
    let total = 0;
    for (let i =0; i <= n; i++) {
        total += i;
    }
    return total;
}
console.log(addUpTo(4));


// cara 2
function addUpTo2(n) {
    return n * (n + 1) / 2;
}
// console.log(addUpTo2(4));

var time1 = performance.now();
addUpTo(1000000000)
var time2 = performance.now();
console.log(`Time Elapsed: ${(time2 - time1) / 1000} seconds.`)
// console.log(performance.now())

