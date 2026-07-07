function createCharacters(){
    const characters = [
        { name: "Warrior", level: 10, health: 300 },
        { name: "Mage", level: 12, health: 1400 },
        { name: "Archer", level: 8, health: 250 }
    ];
    const charactersPowerUp = characters.map(character => {
        return {
            name : character.name.toUpperCase(),
            level: character.level*2,
            health: character.health*3
        }
    });
    
    console.log(`Hàm charactersPowerUp là:`, charactersPowerUp);
    const possibleWinners = characters.filter(character => {
        return character.health > 1000
    });
    console.log(`Người có khả năng chiến thắng lớn nhất là:`, possibleWinners);
    return possibleWinners;
}
createCharacters();


function printLeaderboard(players){
    players.sort((a,b) => b-a);
    players.forEach((player, index) => {
        let hang = index +1;
        let huychuong = "";

        if (hang === 1) {
            huychuong = "🥇";
        } else if (hang === 2) {
            huychuong = "🥈";
        } else if (hang === 3) {
            huychuong = "🥉";
        } else {
            huychuong = "  ";
        };
        console.log(`${huychuong} ${hang}. ${player.name} - ${player.score} pts`)
    });
}

const players = [
        {name: "Hân", score: 1000},
        {name: "Hiền", score: 1200},
        {name: "Nhân", score: 1900},
        {name: "Mã", score: 800},
        {name: "Mã", score: 900},
    ]
printLeaderboard(players)
