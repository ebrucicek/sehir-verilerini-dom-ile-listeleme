let cities = [
  {
    city: "Adana",
    famousFor: "Kebap",
    type: "food",
    plateNumber: "01"
  },
  {

    city: "Ankara",
    famousFor: "Simidi",
    type: "food",
    plateNumber: "06"
  },
  {
    city: "İstanbul",
    famousFor: "Boğaz",
    type: "place",
    plateNumber: "34"
  },
  {
    city: "İzmir",
    famousFor: "Boyoz",
    type: "food",
    plateNumber: "35"
  },
  {
    city: "Bursa",
    famousFor: "İskender Kebabı",
    type: "food",
    plateNumber: "16"
  },
  {
    city: "Antalya",
    famousFor: "Düden Şelalesi",
    type: "place",
    plateNumber: "07"
  },
  {
    city: "Gaziantep",
    famousFor: "Baklava",
    type: "food",
    plateNumber: "27"
  },
  {
    city: "Konya",
    famousFor: "Etli Ekmek",
    type: "food",
    plateNumber: "42"
  },
  {
    city: "Trabzon",
    famousFor: "Hamsi",
    type: "food",
    plateNumber: "61"
  },
  {
    city: "Kayseri",
    famousFor: "Mantı",
    type: "food",
    plateNumber: "38"
  },
  {
    city: "Eskişehir",
    famousFor: "Lületaşı",
    type: "place",
    plateNumber: "26"
  },
  {
    city: "Rize",
    famousFor: "Çay",
    type: "food",
    plateNumber: "53"
  },
  {
    city: "Erzurum",
    famousFor: "Cağ Kebabı",
    type: "food",
    plateNumber: "25"
  },
  {
    city: "Diyarbakır",
    famousFor: "Karpuz",
    type: "place",
    plateNumber: "21"
  },
  {
    city: "Mardin",
    famousFor: "Taş Evler",
    type: "place",
    plateNumber: "47"
  },
  {
    city: "Van",
    famousFor: "Van Kedisi",
    type: "place",
    plateNumber: "65"
  },
  {
    city: "Sivas",
    famousFor: "Kangal Köpeği",
    type: "place",
    plateNumber: "58"
  },
  {
    city: "Şanlıurfa",
    famousFor: "Balıklıgöl",
    type: "place",
    plateNumber: "63"
  },
  {
    city: "Mersin",
    famousFor: "Tantuni",
    type: "food",
    plateNumber: "33"
  },
  {
    city: "Muğla",
    famousFor: "Turistik Yerleri",
    type: "place",
    plateNumber: "48"
  },
  {
    city: "Çanakkale",
    famousFor: "Tarihi Gelibolu Yarımadası",
    type: "place",
    plateNumber: "17"
  },
  {
    city: "Hatay",
    famousFor: "Antakya Mozaikleri",
    type: "place",
    plateNumber: "31"
  },
  {
    city: "İzmir",
    famousFor: "Efes Antik Kenti",
    type: "place",
    plateNumber: "35"
  },
  {
    city: "Nevşehir",
    famousFor: "Kapadokya",
    type: "place",
    plateNumber: "50"
  },
  {
    city: "Aydın",
    famousFor: "Milet Antik Kenti",
    type: "place",
    plateNumber: "09"
  }
];


let yazi = "<ul>";

for (let city of cities) {
  yazi += `<li>
    ${city.city},
    ${city.famousFor}, 
    ${city.type},
    ${city.plateNumber}</li>`;
}

yazi += "</ul>";
let bilgi = document.getElementById("bilgi");
bilgi.innerHTML = yazi;

let yemekTitle = document.getElementById("yemekTitle");
let tarihiYerTitle = document.getElementById("tarihiYerTitle");
let tekPlakaTitle = document.getElementById("tekPlakaTitle");
let ciftPlakaTitle = document.getElementById("ciftPlakaTitle");

yemekTitle.innerText = "Yemekleriyle Ünlü Olan Şehirler";
tarihiYerTitle.innerText = "Tarihi Yerleriyle Ünlü Olan Şehirler";
tekPlakaTitle.innerText = "Tek Plaka Numaralı Şehirler";
ciftPlakaTitle.innerText = "Çift Plaka Numaralı Şehirler";


let yemekler = "<ul>";

for (let unluYemek of cities) {
  if (unluYemek.type === "food") {
    yemekler += `<li> ${unluYemek.city}</li>`
  }
}

let yemek = document.getElementById("yemek");
yemek.innerHTML = yemekler;


let tarihiYerler = "<ul>";


for (let yer of cities) {
  if (yer.type === "place") {
    tarihiYerler += `<li> ${yer.city} </li>`
  }
}

let tarihiYer = document.getElementById("tarihiYer");
tarihiYer.innerHTML = tarihiYerler;


tekPlakaSehirleri = "<ul>";
ciftPlakaSehirleri = "<ul>";

for (plaka of cities) {
  if (plaka.plateNumber % 2 === 0) {
    ciftPlakaSehirleri += `<li>${plaka.city} </li>`
  } else {
    tekPlakaSehirleri += `<li>${plaka.city} </li>`
  }
}

let tekPlaka = document.getElementById("tekPlaka");
let ciftPlaka = document.getElementById("ciftPlaka");
tekPlaka.innerHTML = tekPlakaSehirleri;
ciftPlaka.innerHTML = ciftPlakaSehirleri;