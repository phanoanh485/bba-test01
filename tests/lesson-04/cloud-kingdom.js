let playerName = "Mario";
let currentLives = 3;
const coins = [25, 30, 45];
let tong = 0;
let trungbinh = 0;

for (let i = 0; i < coins.length; i++){
    tong += coins[i];
    trungbinh = tong/3;
}
console.log(`Trung bình giá trị là: ${trungbinh}`);