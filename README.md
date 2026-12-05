# team-finder
This is my club/team finder, built with HTML, CSS and Javascript. To use it, connect/link all the files to index.html 

# how i made it

First I made the html, consisting of input, button and a <p> tag for showing results
I also linked fontawesome to make it more premium ig 💀
Then I styled it, using slightly darkened gold for the button and red for the background color after I centered all the elements in the body in the middle whilst keeping all text color white (#FFFFFF)
Soon I added javascript to fetch API from https://www.thesportsdb.com (thank you! ❤️)
Turned all responses to JSON
Finally showed it in the <p> tag for a display with the clubs image on top.
To put that image on top, i used inner html fetched all the text data and then put a <img> tag with the src being the ${data.teams[0].strBadge} from whatever the user input

# how it works

search a team and click the button (not enter key) to find the football clubs, american football teams, and even basketball teams.

# contact

if there is any problems or anything i can make it improve, contact me!!

wehbfootball@gmail.com
