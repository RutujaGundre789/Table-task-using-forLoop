const cl = console.log;
const stdContainer = document.getElementById("stdContainer");
const planetContainer = document.getElementById("planetContainer");
const mountainContainer = document.getElementById("mountainContainer");
const universityContainer = document.getElementById("universityContainer");
const animalContainer = document.getElementById("animalContainer");
 let stdArr = [
  {
	fname: 'Jhon', 
    lname: 'Doe',  
	email: 'jhon@gmail.com',
    contact: 1234567890,
    stdId: '123'
  },
  {
    fname: 'May',
    lname: 'Doe',
    email: 'May@gmail.com',
    contact: 1234567890,
    stdId: '124'
  },
  {
    fname: 'June',
    lname: 'Doe',
    email: 'june@gmail.com',
    contact: 1234567890,
    stdId: '125'
  },
  {    
    fname: 'July',
    lname: 'Doe',
    email: 'july@gmail.com',
    contact: 1234567890,
    stdId: '126'
  }
]

let result = ``;
for(let i = 0; i < stdArr.length; i++){
	result += `
	            <tr class="text-center">
					<td>${i+1}</td>
					<td>${stdArr[i].fname} ${stdArr[i].lname}</td>
					<td>${stdArr[i].email}</td>
					<td>${stdArr[i].contact}</td>
					<td>${stdArr[i].stdId}</td>
					<td class="text-center">
						   <i class="fa-solid fa-pen-to-square fa-2x text-primay" role="button"></i>
					</td>
					<td class="text-center">
						   <i class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
					</td>
				</tr>
	          `
}
stdContainer.innerHTML = result;

var planets = [
  { planetName: "Mercury", distanceFromSunKm: 57910000, diameterKm: 4879, hasRings: false, numberOfMoons: 0 },
  { planetName: "Venus", distanceFromSunKm: 108200000, diameterKm: 12104, hasRings: false, numberOfMoons: 0 },
  { planetName: "Earth", distanceFromSunKm: 149600000, diameterKm: 12742, hasRings: false, numberOfMoons: 1 },
  { planetName: "Mars", distanceFromSunKm: 227900000, diameterKm: 6779, hasRings: false, numberOfMoons: 2 },
  { planetName: "Jupiter", distanceFromSunKm: 778500000, diameterKm: 139820, hasRings: true, numberOfMoons: 79 }
];

let result1 = ``;
for(let i = 0; i < planets.length; i++){
	result1 += `
	            <tr class="text-center">
					<td>${i+1}</td>
					<td>${planets[i].planetName}</td>
					<td>${planets[i].distanceFromSunKm}</td>
					<td>${planets[i].diameterKm}</td>
					<td>${planets[i].hasRings}</td>
					<td>${planets[i].numberOfMoons}</td>
					<td class="text-center">
					   <i class="fa-solid fa-pen-to-square fa-2x text-primay" role="button"></i>
					</td>
					<td class="text-center">
					   <i class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
					</td>
				</tr>
	           `
}
planetContainer.innerHTML = result1;
var mountains = [
  { mountainName: "Everest", heightMeters: 8848, locationContinent: "Asia", firstAscentYear: 1953, isVolcano: false },
  { mountainName: "K2", heightMeters: 8611, locationContinent: "Asia", firstAscentYear: 1954, isVolcano: false },
  { mountainName: "Kangchenjunga", heightMeters: 8586, locationContinent: "Asia", firstAscentYear: 1955, isVolcano: false },
  { mountainName: "Matterhorn", heightMeters: 4478, locationContinent: "Europe", firstAscentYear: 1865, isVolcano: false },
  { mountainName: "Mount Fuji", heightMeters: 3776, locationContinent: "Asia", firstAscentYear: null, isVolcano: true }
];

let result2 = ``;
for(let i = 0; i < mountains.length; i++){
	result2 += `
                <tr class="text-center">
					<td>${i+1}</td>
					<td>${mountains[i].mountainName}</td>
					<td>${mountains[i].heightMeters}</td>
					<td>${mountains[i].locationContinent}</td>
					<td>${mountains[i].firstAscentYear}</td>
					<td>${mountains[i].isVolcano}</td>
					<td class="text-center">
					   <i class="fa-solid fa-pen-to-square fa-2x text-primay" role="button"></i>
					</td>
					<td class="text-center">
						  <i class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
					</td>
				</tr>
	           `
}

mountainContainer.innerHTML = result2;



var universities = [
  { uniName: "Harvard University", foundedYear: 1636, countryLocated: "USA", studentCount: 21000, worldRanking: 1 },
  { uniName: "University of Oxford", foundedYear: 1096, countryLocated: "UK", studentCount: 24000, worldRanking: 2 },
  { uniName: "Stanford University", foundedYear: 1885, countryLocated: "USA", studentCount: 17000, worldRanking: 3 },
  { uniName: "University of Cambridge", foundedYear: 1209, countryLocated: "UK", studentCount: 19000, worldRanking: 4 },
  { uniName: "MIT", foundedYear: 1861, countryLocated: "USA", studentCount: 11500, worldRanking: 5 }
];
let result3 = ``;
for(let i = 0; i < universities.length; i++){
	result3 += `
                <tr class="text-center">
					<td>${i+1}</td>
					<td>${universities[i].uniName}</td>
					<td>${universities[i].foundedYear}</td>
					<td>${universities[i].countryLocated}</td>
					<td>${universities[i].studentCount}</td>
					<td>${universities[i].worldRanking}</td>
					<td class="text-center">
					   <i class="fa-solid fa-pen-to-square fa-2x text-primay" role="button"></i>
					</td>
					<td class="text-center">
						  <i class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
					</td>
				</tr>
	           `
}

universityContainer.innerHTML = result3;

var animals = [
  { species: "African Elephant", averageWeightKg: 6000, habitatType: "Savannah", lifespanYears: 70, endangeredStatus: "Vulnerable" },
  { species: "Bald Eagle", averageWeightKg: 6.3, habitatType: "Forests", lifespanYears: 20, endangeredStatus: "Least Concern" },
  { species: "Giant Panda", averageWeightKg: 100, habitatType: "Bamboo Forests", lifespanYears: 20, endangeredStatus: "Vulnerable" },
  { species: "Blue Whale", averageWeightKg: 150000, habitatType: "Ocean", lifespanYears: 90, endangeredStatus: "Endangered" },
  { species: "Komodo Dragon", averageWeightKg: 70, habitatType: "Tropical Islands", lifespanYears: 30, endangeredStatus: "Vulnerable"}
];

let result4 = ``;
for(let i = 0; i < animals.length; i++){
	result4 += `
                <tr class="text-center">
					<td>${i+1}</td>
					<td>${animals[i].species}</td>
					<td>${animals[i].averageWeightKg}</td>
					<td>${animals[i].habitatType}</td>
					<td>${animals[i].lifespanYears}</td>
					<td>${animals[i].endangeredStatus}</td>
					<td class="text-center">
					   <i class="fa-solid fa-pen-to-square fa-2x text-primay" role="button"></i>
					</td>
					<td class="text-center">
						  <i class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
					</td>
				</tr>
	           `
}

animalContainer.innerHTML = result4;
