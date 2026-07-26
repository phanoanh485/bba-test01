function findPairDivisibleBy17() {
    let count = 0;
    for (let i = 1; i <=100; i++){
        for (let j = i+1; j <= 100; j++){
            let tong = i+j;
            if (tong%17 === 0){
                console.log(`(${i}, ${j}) ${tong}`);
                count += 1;
            }
        }
    }
    console.log(`Tổng số cặp: ${count} `)
}

findPairDivisibleBy17();