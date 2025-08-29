var siteNameinput = document.getElementById("SiteName");
var siteURLinput = document.getElementById("SiteURL");
var sitelist = [];

if (localStorage.getItem("container") !== null) {
  sitelist = JSON.parse(localStorage.getItem("container")); 
  display(); 
}

function addItem(){
    if((validationName()&validationUrl())===0){
      document.getElementById("layer").classList.remove("d-none");
    }
    else{
      var site = {
        name: siteNameinput.value,
        url: siteURLinput.value,
      };
      sitelist.push(site);
      localStorage.setItem("container", JSON.stringify(sitelist));
      display();
      clearForm();
    }
}

function closeX(){
  document.getElementById("layer").classList.add("d-none");
}
function clearForm() {
  siteNameinput.value = null;
  siteURLinput.value = null;
  
  siteNameinput.classList.remove("is-valid");
  siteURLinput.classList.remove("is-valid");
}

function display() {
  var li = " ";
  for (var i = 0; i < sitelist.length; i++) {
    li += `<tr>
    <th scope="row">${i + 1}</th>
    <td>${sitelist[i].name}</td>
    <td><a href="${sitelist[i].url}"><button class="visit btn btn-success"><i class="fa-solid fa-eye"></i> Visit</button></a></td>
    <td><button onclick="deleteItem(${i})"  class="delete btn btn-danger"><i class="fa-solid fa-trash-can"></i> Delete</button></td>
    </tr>`;
  }
  document.getElementById("data").innerHTML = li;
}

function deleteItem(i) {
  sitelist.splice(i, 1);
  localStorage.setItem("container", JSON.stringify(sitelist));
  display();
}

function validationName(){
  var regex = /^[a-zA-Z][a-zA-Z0-9 _-]{2,19}$/; 
  var text = siteNameinput.value;
  if(regex.test(text)){
    siteNameinput.classList.add("is-valid");
    siteNameinput.classList.remove("is-invalid");
    return true;
  }
  else{
    siteNameinput.classList.add("is-invalid");
    siteNameinput.classList.remove("is-valid");
    return false;
  }
}
function validationUrl(){
  var regex = /^https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&\/=]*)$/; 
  var text = siteURLinput.value;
  if(regex.test(text)){
    siteURLinput.classList.add("is-valid");
    siteURLinput.classList.remove("is-invalid");
    return true;
  }
  else{
    siteURLinput.classList.add("is-invalid");
    siteURLinput.classList.remove("is-valid");
    return false;
  }
}