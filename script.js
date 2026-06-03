//Create you project here from scratch
const moviesList = [
    { movieName: "Flash", price: 7 },
    { movieName: "Spiderman", price: 5 },
    { movieName: "Batman", price: 4 },
  ];
// Use moviesList array for displaing the Name in the dropdown menu
const selectMovie = document.querySelector("select");
moviesList.forEach((movie) => {
  const option = document.createElement("option");
  option.classList.add("selectMovie");
  option.textContent = `${movie.movieName} $${movie.price}`;
  option.value = movie.movieName;
  selectMovie.appendChild(option);
});
selectMovie.addEventListener("change", (e) => {
  const selectedName = e.target.value;

  moviesList.forEach((movie) => {
    if (movie.movieName === selectedName) {
      document.querySelector("#movieName").textContent = movie.movieName;
      document.querySelector("#moviePrice").textContent = `$ ${movie.price}`;
    }
  })
});

//Add eventLister to each unoccupied seat
let selectedSeatsArray = [];
const seats = document.querySelectorAll("#seatCont .seat");
seats.forEach((seat) => {
  if (!seat.classList.contains("occupied")) {
    seat.addEventListener("click", () => {
      seat.classList.toggle("selected");
const currentSelected = document.querySelectorAll("#seatCont .seat.selected");
      selectedSeatsArray = Array.from(currentSelected);
      update();
    })
  }
});

function update() {
  const selectedSeats = document.querySelectorAll("#seatCont .seat.selected");
  const noOfSeats = selectedSeatsArray.length;
  const currentMovie = document.querySelector("#selectMovie").value;
    moviesList.forEach((movie) => {
        if (movie.movieName === currentMovie) {
            const totalPrice = noOfSeats * movie.price;
            document.querySelector("#totalPrice").textContent = `$ ${totalPrice}`;
            document.querySelector("#numberOfSeat").textContent = noOfSeats;
        }
    })
    const holder = document.querySelector("#selectedSeatsHolder");
    holder.innerHTML = "";
selectedSeatsArray.forEach(() => {
    const seatIcon = document.createElement("div");
    seatIcon.classList.add("seat","selected");
    holder.appendChild(seatIcon);
})
};
//Add eventLsiter to continue Button
const continueButton = document.querySelector("#proceedBtn");
continueButton.addEventListener("click", () => {
    const selectedSeats = document.querySelectorAll("#seatCont .seat.selected");
    const noOfSeats = selectedSeats.length;
    if (noOfSeats == 0) {
      alert("Oops no seat Selected")
    }
    else {
      alert("Yayy! Your Seats have been booked")
    }
    selectedSeats.forEach((seat)=>{
    seat.classList.remove("selected");
    seat.classList.add("occupied");
    });
    document.querySelector("#totalPrice").textContent = 0;
    document.querySelector("#numberOfSeat").textContent = 0;
    document.querySelector("#selectedSeatsHolder").innerHTML = '<span class="noSelected">No seat Selected</span>';
})
//Add eventListerner to Cancel Button
const cancelButton = document.querySelector("#cancelBtn")
cancelButton.addEventListener("click", () => {
    const selectedSeats = document.querySelectorAll("#seatCont .seat.selected");
    selectedSeats.forEach((seat) => {
    seat.classList.remove("selected");
    });
  document.querySelector("#totalPrice").textContent = 0;
  document.querySelector("#numberOfSeat").textContent = 0;
document.querySelector("#selectedSeatsHolder").innerHTML = '<span class="noSelected">No seat Selected</span>';
});