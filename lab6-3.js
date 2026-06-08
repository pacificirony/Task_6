let audits = [
    {
        name: "aud 134",
        capacity: 10,
        faculty: "physics"
    },

    {
        name: "aud 201",
        capacity: 20,
        faculty: "philosophy"
    },

    {
        name: "aud 672",
        capacity: 18,
        faculty: "law"
    },

    {
        name: "aud 222",
        capacity: 15,
        faculty: "law"
    },

    {
        name: "aud 084",
        capacity: 20,
        faculty: "history"
    },

    {
        name: "aud 997",
        capacity: 16,
        faculty: "physics"
    }
]

audits.sort((a, b) => a.faculty.localeCompare(b.faculty));

function showAuds(arr){
    arr.forEach(el => {
        console.log(`№ Аудитории: ${el.name}`);
        console.log(`Вместимость: ${el.capacity}`);
        console.log(`Факультет: ${el.faculty}\n`);
    });
}


function showAudFac(facName){
    let exists = audits.find(el => el.faculty == facName);
    if (exists === undefined){
        console.log(`Для факультета ${facName} отсутствуют аудитории`)
    }
    else{
        let facsArr = audits.filter(el => el.faculty == facName);
        console.log(`Аудитории факультета ${facName}:\n`);
        showAuds(facsArr);
    }
    
}


let group1 = {
    name: "PZ-17",
    amount: 10,
    faculty: "law"
}

function audToGroup(groupObj){
    let exists = audits.find(el => el.faculty == groupObj.faculty);
    if (exists === undefined){
        console.log(`Группа указанного факультета не имеет аудиторий`);
    }
    else {
        let usable = audits.filter(el => {
            if (el.capacity >= groupObj.amount &&
                 el.faculty == groupObj.faculty){
                    return el;
                 }
        });
        if(usable.length==0){
            console.log(`Группа слишком большая`);
        }
        else{
            showAuds(usable);
        }
    }
}

audToGroup(group1);
