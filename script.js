/*Welcome Screen*/

function backToWelcome(){
	var x = document.getElementById("welcomeScreen");
	if(x.style.display == "none"){
		x.style.display = "block";
		document.getElementById("newPlayer").style.display = "none";
		document.getElementById("returningPlayer").style.display = "none";
		} 
	else {x.style.display = "none";} 
	
}


function openSignIn(){
	var x = document.getElementById("returningPlayer");
	if(x.style.display == "none"){
		x.style.display = "block";
		document.getElementById("newPlayer").style.display = "none";
		document.getElementById("welcomeScreen").style.display = "none";
		} 
	else {x.style.display = "none";} 
	
}

function openNew(){
	var x = document.getElementById("newPlayer");
	if(x.style.display == "none"){
		x.style.display = "block";
		document.getElementById("returningPlayer").style.display = "none";
		document.getElementById("welcomeScreen").style.display = "none";
		} 
	else {x.style.display = "none";} 
	
}



/*Racer Screen*/

const racerPics = ["https://img.buzzfeed.com/buzzfeed-static/static/2013-12/enhanced/webdr01/4/19/anigif_enhanced-buzz-18348-1386203535-14.gif?downsize=700%3A%2A&output-quality=auto&output-format=auto", 
"https://i.pinimg.com/originals/67/05/59/67055931adc50a1ff18a2c8c2c1ce952.gif", "https://i.pinimg.com/originals/f9/ae/20/f9ae208fcd4718f84f9aa4d44aeffb2f.gif", "https://i.pinimg.com/originals/0f/b2/87/0fb287f99a6e21e99625d88288996119.gif", 
"https://external-preview.redd.it/ietV7jxaordmo9GyFrfOEsf1c80BoQLzuC7Q_emPUAc.gif?auto=webp&s=40c24e801e6fabadd49ef224379a62962d88c273",
"https://media0.giphy.com/media/v1.Y2lkPTVkODljZDVkbG9yZG5yZGJhd3J1cXh5bzgwdXp2MGxsamZneTFjM2U0bzlpcm9vbCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/whUGWqc3L8uZveDBx5/200.gif",
"https://38.media.tumblr.com/050da7e25c59086fa5aea4eb7ea2aa77/tumblr_ml0te2Vvzs1qm1xveo1_r1_400.gif",
"https://i.redd.it/2w16y0v1txmh1.gif",
"https://img.wattpad.com/898a786fee50baca285260697bdee87dcd51ab8a/68747470733a2f2f73332e616d617a6f6e6177732e636f6d2f776174747061642d6d656469612d736572766963652f53746f7279496d6167652f696c394d71754b436d6877747a773d3d2d3331343530313732362e313437366663303263613361623335633635363538303433363035342e676966",
"https://i.pinimg.com/originals/dd/ed/15/dded15d473d44d0548eb20e2fdee9443.gif"];

const carPics = ["https://media2.giphy.com/media/hGsnIkh2VVNqVsxpnl/giphy.gif",
"https://i.pinimg.com/originals/d3/87/67/d38767677bd9be4cea06ca1400a9f040.gif",
"https://i.makeagif.com/media/2-01-2021/MDrvr0.gif",
"https://i.pinimg.com/originals/57/11/cf/5711cf196d743c9a402c225bfa148661.gif",
"https://img.wattpad.com/232c9cd630ebacae0fd00c779a2324a99d176bbb/68747470733a2f2f73332e616d617a6f6e6177732e636f6d2f776174747061642d6d656469612d736572766963652f53746f7279496d6167652f365333456c663374342d733075513d3d2d313233373633323035352e313666396465303736663561373331383231323339353735303037332e676966",
"https://64.media.tumblr.com/525680b65e2f97f921ce3348e8c2cc7d/tumblr_p4zdjvgCmf1rm97r4o1_400.gif",
"https://media1.giphy.com/media/v1.Y2lkPWFlZWNjYzExNm56bnkwM2ppOTVydHpqcGs4dzVqM2J2cDM4ZmRtZnMxbjBkbXZweSZlcD12MV9naWZzX2dpZklkJmN0PWc/DrZNzk4hUsLuWhhfsc/200.gif",
"https://i.pinimg.com/736x/f9/04/b5/f904b5b1c765667f4ff27208cc87a008.jpg",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtpUGaliW0zz0IhNHhhv5gomZoHk1spPLOlAgRoT4JkjtU6b30QGRI_bQ&s=10",
"https://images.steamusercontent.com/ugc/23189284118730110/0B50CEE93D04E140030FDE5AF0370CBAB5CD0EA2/"
];


const racers = [
{racer: "Brain", car: "Nissan Skyline", speed: "321", acc: "4.6"},
{racer: "Dominic", car: "Dodge Charger", speed: "214", acc: "4.8"},
{racer: "Han", car: "Nissan Silvia", speed: "209", acc: "5.4"},
{racer: "Letty", car: "Nissan 240sx", speed: "196", acc: "11.6"},
{racer: "Tej", car: "Toyota Supra", speed: "249", acc: "4.6"},
{racer: "Roman", car: "Mitsubishi Eclipse Spyder", speed: "241", acc: "7.4"},
{racer: "Takashi", car: "Nissan Fairlady", speed: "249", acc: "4.2"},
{racer: "Johnny Tran", car: "Honda S2000", speed: "241", acc: "6.4"},
{racer: "Vince", car: "Nissan Maxima", speed: "212", acc: "5.7"},
{racer: "Suki", car: "Honda S2000", speed: "241", acc: "6.4"}
];


let i = 0;
let racerID = 0;

function displayRacer(){
	document.getElementById("racerPics").src = racerPics[i];
	document.getElementById("carPics").src = carPics[i];
	document.getElementById("racerName").textContent = racers[i].racer;
	document.getElementById("carName").textContent = racers[i].car;
	document.getElementById("speed").textContent = racers[i].speed;
	document.getElementById("accer").textContent = racers[i].acc;
	racerID = i;
	console.log(racerID);
	localStorage.setItem("racerID", i);
}

function nextRacer(){
	if(i == 9) i = 0;
	else i += 1;
	displayRacer();
}

function prevRacer(){
	if(i == 0) i = 9;
	else i -= 1;
	displayRacer();
}



document.getElementById("next")?.addEventListener("click", nextRacer);
document.getElementById("prev")?.addEventListener("click", prevRacer);
