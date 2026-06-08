let check = [
    {
        name: "sausages",
        count: 4,
        cost: 1.33
    },

    {
        name: "milk",
        count: 2,
        cost: 4.99
    },

    {
        name: "egg",
        count: 10,
        cost: 2.00
    },

    {
        name: "cola",
        count: 1,
        cost: 2.50
    },

    {
        name: "pasta",
        count: 1,
        cost: 3.50
    }
]

check.sort((a, b) => {
    return a.cost - b.cost;
})


function printCheck(arr){
    let total = 0;
    arr.forEach(el => {
        console.log(`Position - ${el.name}`);
        console.log(`Qty - ${el.count} x Price ${el.cost} : ${el.count*el.cost}\n`);
        total+= el.count*el.cost;
    })
    console.log(`TOTAL --> ${total}\n`);
}


function maxCost(arr){
    arr.sort((a, b) => (a.cost*a.count) - (b.cost*b.count));
    console.log(`Самая дорогая покупка:`);
    console.log(`Номенклатура - ${arr[arr.length-1].name}`);
    console.log(`qty - ${arr[arr.length-1].count} x price - ${arr[arr.length-1].cost}`)
    console.log(`TOTAL -- ${arr[arr.length-1].count*arr[arr.length-1].cost}`)
}

maxCost(check);

function avgCounter(arr){
    let totCost = 0;
    let totCount = 0;
    arr.forEach(el => {
        totCost += el.cost * el.count;
        totCount += el.count;
    })
    let avgPrice = Math.floor(totCost / totCount * 100) / 100;
    return avgPrice;
}

console.log(`Средняя стоимость товара в чеке: ${avgCounter(check)}`);