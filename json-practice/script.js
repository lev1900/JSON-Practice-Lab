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
console.log("Song #1:"+playlist[0].title);
}
playlistRequest.send();