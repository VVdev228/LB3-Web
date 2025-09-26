const timeNow = new Date()

const webTime = timeNow.toLocaleTimeString("en-US",{
    weekday:"long",
    month:"long",
    day:'numeric',
    year:"numeric",
    hour:"2-digit",
    minute:"2-digit",
    hour12:false
    
})

const myTime = webTime.replace("at", "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;");


document.querySelectorAll('#news > :not(h2)').forEach(el => el.remove());


document.getElementById("time").innerHTML = myTime

document.getElementById("soft").innerHTML = "Proffesional Soft"


const dataSite = {
    proSoft: [
        "Firewall",
        "Antivirus",
        "VPN"
    ],
    whyUs:[
        "High quality",
        "Reliable",
        "Fast"
    ]
};

const items = dataSite.proSoft
  .map(s => s.trim())
  .filter(Boolean)
  .sort((a, b) => a.localeCompare(b, "uk", { sensitivity: "base" }));

const ul = document.querySelector(".prof-soft-list");
ul.innerHTML = items.map(x => `<li class="prof-soft-item">${x}</li>`).join("");



const items2 = dataSite.whyUs.slice().sort((a,b)=>a.localeCompare(b,"uk",{sensitivity:"base"}));
const lis = document.getElementsByClassName("list1")[0].children;

for (let i = 0; i < lis.length; i++) {
  lis[i].innerHTML = '<a href="#">' + (items2[i] || '') + '</a>';
}

document.querySelectorAll('[src="images/img1.png"]')[0].setAttribute('src','images/bg-soft.png');