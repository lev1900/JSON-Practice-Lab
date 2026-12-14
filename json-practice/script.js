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
playlistRequest.open("GET", "profile.json");
playlistRequest.onload=function(){
let playlist=JSON.parse(playlistRequest.responseText);
console.log("Name:"+profile.name);
console.log("Song #1:"+playlist.song[0]);
console.log("isSenior:"+profile.isSenior);
console.log("favoriteFoods:"+profile.favoriteFoods[1]);
console.log("favoriteFoods:"+profile.favoriteFoods.length);
}
playlistRequest.send();