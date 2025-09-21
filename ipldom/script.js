var arr = [{
    team: 'mi',
    fullname: 'mumbai indians',
    primarycolor: '#004BA0',
    secondarycolor: '#ebf2faff',
    trophy: 5
},
{
    team: 'csk',
    fullname: 'chennai super kings',
    primarycolor: '#fdb913',
    secondarycolor: '#0081ef',
    trophy: 5
},
{
    team: 'kkr',
    fullname: 'kolkata knight riders',
    primarycolor: '#2e0854',
    secondarycolor: '#552e69',
    trophy: 2
},
{
    team: 'srh',
    fullname: 'sunrisers hyderabad',
    primarycolor: '#ff6200',
    secondarycolor: '#32231c',
    trophy: 1
},
{
    team: 'rr',
    fullname: 'rajasthan royals',
    primarycolor: '#ea1e63',
    secondarycolor: '#00008b',
    trophy: 1
},
{
    team: 'dc',
    fullname: 'delhi capitals',
    primarycolor: '#00008b',
    secondarycolor: '#000000',
    trophy: 0
},
{
    team: 'pbks',
    fullname: 'punjab kings',
    primarycolor: '#d62027',
    secondarycolor: '#b6b1b1',
    trophy: 0
},
{
    team: 'rcb',
    fullname: 'royal challengers bangalore',
    primarycolor: '#a00000ff',
    secondarycolor: '#000000',
    trophy: 1
},
{
    team: 'gt',
    fullname: 'gujarat titans',
    primarycolor: '#1a2c4e',
    secondarycolor: '#b39965',
    trophy: 1
},
{
    team: 'lsg',
    fullname: 'lucknow super giants',
    primarycolor: '#006544',
    secondarycolor: '#7b3e34',
    trophy: 0
}]
var star = document.querySelector("#box")
var guess = document.querySelector("h2")
var full = document.querySelector("#full")

var btn = document.querySelector("button")

btn.addEventListener('click', function () {
    var a = Math.floor(Math.random()*arr.length)
    var b=arr[a]
star.innerHTML=b.team
box.style.color=b.secondarycolor
box.style.backgroundColor=b.primarycolor

guess.innerHTML=b.trophy
full.innerHTML=b.fullname



    
    
   
   
    




})