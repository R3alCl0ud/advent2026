const originalInstructions = "brrgoooogrovgvrovoobovrrorogbbvbovrvvoobgvobrvorgbvorgbvooorrbbvbboorvrbrbbgoogorvogrgvvobvbovogvrogooobbgoggroorrobrvobvbborbboovobvgvgvobovrrovvgggrorobvrggorgoggrrovobgrborrorggrgvoborrbggvorgvgooobooogbrrgvvvgbovvbgrgobrvvogbrvvoggvgogbogbogvbrvorbvorvoobobvgobvgbvrgorbobrogggrgogovrobbrgrgrgogbgogvovbvboorgbvgbvvbogvrgggvorvoggvbrrrrgbvbgbboobborbovgogvoobgbgrborgooogvvrrbvovobbvgvgvbovovgbrvbggvrogrovvbgbvbgobobbrbrorrbobvbbgorogggoggggovrbbobvvrvvbbrogobgvrvrbrvgvvggoorrbbogbvrrrbbogrggoborgrobvoobbgvbgbgogvvbvbvbvrrvorbrbbbggvgbggggbvobobogrvvbrgrobvvgoggbbvrgbbrogrooobvoogoovbvovbvobovbgoobvogvovborvrvrorgooorbogggoooggogbrvvgovrbbvborovbbvrrbvvgoggrgvoggbrbobgoggorgbgvgggooovooroorobgooggbobogvoooggogorggorgovgovgoboooggbgoggbgogobrggrovgbrovrgvovvvorogoobgovbrvvogbvbrgborooogrbbovgrbborvorgvgbbooogrvgborvbgvvvrrboorggoggrorogbvroggobovvgbgvvbgrvrobovvrggbovvvrobboogovvgbgogvgbbgobbbbgbg";

// THE SOLUTION BEGINS BELOW

// this lookup table contains the amount of steps
// it took to get to the current waypoint from the previous waypoint
const stepsFromPreviousWaypoint = {
    "r": {
        "r": 6,
        "o": 5,
        "y": 4,
        "g": 3,
        "b": 2,
        "v": 1,
    },
    "o": {
        "r": 1,
        "o": 6,
        "y": 5,
        "g": 4,
        "b": 3,
        "v": 2,
    },
    "y": {
        "r": 2,
        "o": 1,
        "y": 6,
        "g": 5,
        "b": 4,
        "v": 3,
    },
    "g": {
        "r": 3,
        "o": 2,
        "y": 1,
        "g": 6,
        "b": 5,
        "v": 4,
    },
    "b": {
        "r": 4,
        "o": 3,
        "y": 2,
        "g": 1,
        "b": 6,
        "v": 5,
    },
    "v": {
        "r": 5,
        "o": 4,
        "y": 3,
        "g": 2,
        "b": 1,
        "v": 6,
    },
}


// if my calculations are correct, this is basically just a version of the fibonacci recursive functoin
// that uses the lookup table to build the amount of steps but backwards. 
// should be the same. but having the fixed position at 0 made it easier for me to think about.
// ie since we know the first step is always r, if we work backwards we can count it.
// though another solution would be to effectively just add the starting r to the instruction list.
// but this seemed easier and a potentially faster solution.
function countDistanceTraveledToPosition(str, position) {
    let currentWaypoint = str[position];

    let table = stepsFromPreviousWaypoint[currentWaypoint];
    if (position <= 0) {
        return table.r;
    }
    let previousWaypoint = str[position - 1]

    return countDistanceTraveledToPosition(str, position - 1) + table?.[previousWaypoint] || 6
}

//
console.log(countDistanceTraveledToPosition(input, input.length - 1));





// PART 2: THE SORTENING LMAO


let waypointsSeenInInstructions = {
    "r": 0,
    "o": 0,
    "y": 0,
    "g": 0,
    "b": 0,
    "v": 0,
};

input.split("").forEach(element => {
    seen[element]++;
});

// Since we know the bot starts at r, the r waypoints should be placed first
// each subsequent group of waypoints should be the one that is 5 away from the last of each group.
let longestInstructions = [
    ...Array.from({ length: seen.r }, () => "r"),
    ...Array.from({ length: seen.v }, () => "v"),
    ...Array.from({ length: seen.b }, () => "b"),
    ...Array.from({ length: seen.g }, () => "g"),
    ...Array.from({ length: seen.y }, () => "y"),
    ...Array.from({ length: seen.o }, () => "o")
]

// debug to see that it is inface assembling the new instructions list correctly
console.log(longestInstructions.join(""));

console.log(`Part 2: ${countDistanceTraveledToPosition(longestInstructions, longestInstructions.length - 1)}`)