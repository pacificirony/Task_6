let purchases = [
    {
        name: "cucumber",
        count: 3,
        isBought: false
    },

    {
        name: "apple",
        count: 8,
        isBought: true
    },

    {
        name: "tomato",
        count: 1,
        isBought: false
    },
    
    {
        name: "salad",
        count: 2,
        isBought: true
    },
    
    {
        name: "cabagge",
        count: 3,
        isBought: true
    },
    
];

purchases.sort((a,b) => {
    return Number(a.isBought) - Number(b.isBought);
})

function purchAdder(good){
    let purch = purchases.find(el => el.name === good.name);
    if (purch === undefined){
        purchases.push(good);
    } 
    else {
        purch.count += good.count;
        purch.isBought = false;
    }
}

let pos = {
    name: "cucumber",
    count: 3,
    isBought: false
}

purchAdder(pos);

function alerter(name){
    let candidate = purchases.find(el => el.name === name);
    if(candidate === undefined){
        console.log(`Элемента ${name} нет в списке`);
    }
    else {
        candidate.isBought = true;
    }
}

alerter("tomato");
alerter("smegma");

