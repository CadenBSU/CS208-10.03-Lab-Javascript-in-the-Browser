const form = document.getElementById("lineup");
form.addEventListener("submit", myLineUp);

function myLineUp(event) {
    event.preventDefault();

    const status = form.elements["status"].value;
    console.log("Status:", status);

    const date = form.elements["gameDate"].value;
    console.log("Date:", date);

    const players = form.elements["players"];
    const selectedPlayers = [];
    for (let i = 0; i < players.length; i++) {
        if (players[i].checked) {
            selectedPlayers.push(players[i].value);
        }
    }
    console.log("Players:", selectedPlayers);

    const playersStr = selectedPlayers.length > 0 ? selectedPlayers.join(", ") : "None";
    const output =
        "Status: " + status + "<br>" +
        "Date: " + date + "<br>" +
        "Players: " + playersStr + "<br>";
    document.getElementById("results").innerHTML = output;
}
