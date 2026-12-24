const categories = [
 ['Barchasi',null],['Burgerlar',0],['Lavashlar',4],['Pitsalar',9],['Hot-doglar',7],['Tovuq',13],['Gazaklar',15],['Kombolar',18],['Ichimliklar',22],['Desertlar',24]
];
const items = [
 [1,'Klassik burger',32000,'265 g','Mol go‘shtidan kotlet, cheddar, pomidor, salat bargi va maxsus sous.','Hit'],
 [1,'Double Smash',49000,'390 g','Ikki qavat mol go‘shti, erigan cheddar, tuzlangan bodring va maxsus QARS sousi.','Top'],
 [1,'Crispy Chicken',34000,'285 g','Qarsildoq tovuq filesi, barra salat bargi va mayin sarimsoqli sous.','Yangi'],
 [1,'Fire Burger',39000,'310 g','Mol go‘shti, xalapenyo qalampiri, cheddar, salat va achchiq chili sousi.','Achchiq'],
 [2,'Grill lavash',31000,'340 g','Grilda pishgan tovuq, pomidor, qizil karam, salat va maxsus sous.','Hit'],
 [2,'Mol go‘shtli lavash',36000,'360 g','Qovurilgan mol go‘shti, pomidor, bodring va qaymoqli sous.'],
 [2,'Pishloqli lavash',35000,'355 g','Tovuq filesi, erigan cheddar, pomidor va sarimsoqli sous.'],
 [4,'Klassik hot-dog',19000,'185 g','Grilda qizartirilgan mol go‘shtli sosiska, ketchup va xantal.'],
 [4,'Chili hot-dog',26000,'230 g','Mol go‘shtli sosiska, cheddar, xalapenyo va qovurilgan piyoz.','Achchiq'],
 [3,'Pepperoni',69000,'30 sm','Mol go‘shtli pepperoni, motsarella, pomidor sousi va oregano.','Hit'],
 [3,'Margarita',58000,'30 sm','Motsarella, yangi pomidor, rayhon va zaytun moyi.'],
 [3,'Tovuq va qo‘ziqorin',72000,'30 sm','Tovuq filesi, shampinyon, qora zaytun, motsarella va oq sous.'],
 [5,'Naggets',24000,'6 dona','Urvoqqa belanib qovurilgan mayin tovuq bo‘laklari.'],
 [5,'BBQ qanotchalar',32000,'4 dona','Dud ta’mli shirin-achchiq BBQ sousidagi tovuq qanotchalari.','Achchiq'],
 [5,'Strips',29000,'4 dona','Ziravorli qarsildoq qobiq ichidagi tovuq filesi.'],
 [6,'Kartoshka fri',15000,'150 g','Tillarang, qarsildoq kartoshka va dengiz tuzi.'],
 [6,'Jaydari kartoshka',17000,'170 g','Po‘sti bilan pishirilgan kartoshka, paprika va xushbo‘y ziravorlar.'],
 [6,'Piyoz halqalari',18000,'8 dona','Yupqa xamirda qovurilgan shirin piyoz halqalari.'],
 [7,'Burger kombo',49000,'1 kishilik','Klassik burger, kartoshka fri va muzdek kola.','−8 000',57000],
 [7,'Lavash kombo',48000,'1 kishilik','Grill lavash, kartoshka fri va rezavorli ichimlik.','−9 000',57000],
 [7,'Do‘stlar seti',99000,'2 kishilik','12 ta qarsildoq strips, kartoshka fri va ikki stakan kola.','−23 000',122000],
 [8,'Kola',10000,'400 ml','Muzli, gazlangan salqin ichimlik.'],
 [8,'Limonad',16000,'400 ml','Yangi limon, yalpiz barglari, muz va gazlangan suv.'],
 [8,'Qulupnayli sheyk',23000,'350 ml','Qulupnay, sut, vanilli muzqaymoq va ko‘pirtirilgan qaymoq.'],
 [9,'Chizkeyk',26000,'140 g','Qaymoqli pishloq, qumoq pechenye va qulupnayli sous.'],
 [9,'Shokoladli brauni',29000,'165 g','Iliq shokoladli brauni, vanilli muzqaymoq va shokoladli sous.'],
 [9,'Shokoladli pechenye',14000,'2 dona','Sariyog‘li yumshoq pechenye va qora shokolad bo‘laklari.']
].map(([cat,name,price,portion,desc,badge,old],id)=>({id,cat,name,price,portion,desc,badge,old}));
const slides=[
 [1,'Double','Smash','Hafta hiti','2x kotlet'],
 [2,'Crispy','Chicken','Yangi ta’m','Qarsildoq!'],
 [4,'Grill','Lavash','Ommabop','Grilda!']
];
const cities={
 Toshkent:[15000,'Chilonzor • Bunyodkor shohko‘chasi, 12','Yunusobod • Amir Temur shohko‘chasi, 87'],
 Samarqand:[12000,'Universitet xiyoboni, 8'],
 Buxoro:[12000,'Navoiy shohko‘chasi, 24']
};
