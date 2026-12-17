let profileRequest=  new XMLHttpRequest();
profileRequest.open("GET", "profile.json");
profileRequest.onload=function(){
let profile=JSON.parse(profileRequest.responseText);
console.log("Name:"+profile.name);
console.log("Grade:"+profile.grade);
console.log("isSenior:"+profile.isSenior);
console.log("favoriteFoods:"+profile.favoriteFoods[1]);
console.log("favoriteFoods:"+profile.favoriteFoods.length);
}
profileRequest.send();


let playlistRequest=  new XMLHttpRequest();
playlistRequest.open("GET", "playlist.json");
playlistRequest.onload=function(){
let playlist=JSON.parse(playlistRequest.responseText);
console.log("Total Songs:"+playlist.length);
console.log("Song #1:"+playlist[0].title);
console.log("Song #3:"+playlist[2].artist);
console.log("Song #4:"+playlist.length);
console.log(playlist[0].minutes +playlist[1].minutes);
}
playlistRequest.send();


let teamRequest=  new XMLHttpRequest();
teamRequest.open("GET", "team.json");
teamRequest.onload=function(){
let team=JSON.parse(teamRequest.responseText);
console.log("Team's Name:"+ team.teamName);
console.log("Coach's name:"+team.coach.name);
console.log("Coach's years:"+team.coach.yearsCoaching);
console.log("Amount of players:"+team.players.length);
console.log("First Player's name:"+team.players[0].name);
console.log("Third Player's position:"+team.players[2].position);
console.log("Last Player's number:"+team.players[3].number);
}
teamRequest.send();


let menuRequest=  new XMLHttpRequest();
menuRequest.open("GET", "menu.json");
menuRequest.onload=function(){
let menu=JSON.parse(menuRequest.responseText);
console.log(menu.date + menu.items.length);
console.log("Second Item:"+ menu.items[1].item);
console.log(menu.items[0].price +menu.items[2].price);

}
menuRequest.send();

//;;oliut658ty7yytgvfbtgh
console.log("Hi");