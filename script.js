function searchProperty(){

let searchValue = document.getElementById("search").value.toLowerCase()

if(searchValue === "delhi"){
alert("Luxury Apartment available in Delhi")
}

else if(searchValue === "mumbai"){
alert("Modern Villa available in Mumbai")
}

else if(searchValue === "bangalore"){
alert("Family House available in Bangalore")
}

else{
alert("No property found")
}

}