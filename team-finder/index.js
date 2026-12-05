 const input = document.getElementById("input")
        const button = document.getElementById("button")
        const display = document.getElementById("display")

        button.addEventListener("click", () => {
            input.value.toLowerCase()
            if (input.value == "") {
                display.innerHTML = `<i class="fa-solid fa-arrow-up"></i> <br> Enter a team`
            } else {
                fetch(`https://www.thesportsdb.com/api/v1/json/123/searchteams.php?t=${input.value}`)
                    .then(res => res.json())
                    .then(data => display.innerHTML = `
           <img src="${data.teams[0].strBadge}" style="width: 75px; height: 75px;"></img>
           Team Name: ${data.teams[0].strTeam}
           Alternate Team Name: ${data.teams[0].strTeamAlternate}
           Sport: ${data.teams[0].strSport}
           First League: ${data.teams[0].strLeague}
           Stadium: ${data.teams[0].strStadium}
           Key words for fans: ${data.teams[0].strKeywords}
           More information: ${data.teams[0].strDescriptionEN}
                       `)
                    .catch(error => display.textContent = "Team not found")
            }
        })
