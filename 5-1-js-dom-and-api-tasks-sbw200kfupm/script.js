/*
=======================================
JavaScript & Web APIs Lab
=======================================
*/

/*  
=======================================
TODO1: Welcome Board
---------------------------------------
When the page loads, display a welcome message 
inside the <p> element with id="t1-msg".

Task:
- Select the element with id "t1-msg".
- Change its text to "Hello, World!".

Hint:
document.getElementById() to change inner HTML;
*/
const el = document.getElementById("t1-msg"); 
el.textContent = "Hello, World!";                 

/*  
=======================================
TODO2: Interaction Corner
---------------------------------------
There is a button with id="t2-btn".
When the button is clicked, change the text inside 
the <p> with id="t2-status" to:
    "You clicked the button!"

Task:
- Get the button element.
- Add a click event listener.
- Inside the event, change the text of the status paragraph.

Hint:
button.addEventListener("click", function () {
    // change text here
});
*/
const btn = document.getElementById("t2-btn");
btn.addEventListener("click", function () {
  const el = document.getElementById("t2-status"); 
  el.textContent = "You clicked the button!";                 
});
 

/*  
=======================================
TODO3: Inspiring Quote Board
---------------------------------------
Use the Quotable API to display a random quote.

API Link:
https://dummyjson.com/quotes/random

Task:
- When the button with id="t3-loadQuote" is clicked:
    - Fetch a random quote from the API.
    - Display the quote text inside the <p> with id="t3-quote".
    - Display the author inside the <p> with id="t3-author".

Hint:
When you fetch from the API, it returns a JSON object like this:
{
  "quote": "Do not watch the clock. Do what it does. Keep going.",
  "author": "Sam Levenson"
}

You do NOT need to create this object manually.
After fetching and converting to JSON, use:
data.quote    // the quote text
data.author   // the author
*/
const btn2 = document.getElementById("t3-loadQuote");
btn2.addEventListener("click", function () {
  fetch("https://dummyjson.com/quotes/random")
  .then(function (response) {
    if (!response.ok) {                 // not 2xx → treat as an error
      throw new Error("HTTP " + response.status);
    }
    return response.json();             // turn response body into JS object
  })
  .then(function (data) {
    // use the JSON data here
    const el = document.getElementById("t3-author"); 
    el.textContent = data.author; 
    const el2 = document.getElementById("t3-quote"); 
    el2.textContent = data.quote; 
  })
  .catch(function (err) {
    // show a friendly message or handle the error
  });                
});
 

 

/*  
=======================================
TODO4: Dammam Weather Now
=======================================
Use the OpenWeatherMap API to display live weather data.

API Link:
https://api.openweathermap.org/data/2.5/weather?q=Dammam&appid=API_KEY=metric

Replace API_KEY with your actual API key from:


Task:
- When the button with id="t4-loadWx" is clicked:
    - Fetch current weather data for Dammam.
    - Show temperature in the element with id="t4-temp".
    - Show humidity in the element with id="t4-hum".
    - Show wind speed in the element with id="t4-wind".

Hint:
data.main.temp      → temperature (°C)
data.main.humidity  → humidity (%)
data.wind.speed     → wind speed (m/s)
*/
const btn3 = document.getElementById("t4-loadWx");
btn3.addEventListener("click", function () { 
  fetch()
  .then(function (response) {
    if (!response.ok) {                 // not 2xx → treat as an error
      throw new Error("HTTP " + response.status);
    }
    return response.json();             // turn response body into JS object
  })
  .then(function (data) {
    // use the JSON data here
    const el = document.getElementById("t4-temp"); 
    el.textContent = data.main.temp; 
    const el2 = document.getElementById("t4-hum"); 
    el2.textContent = data.main.humidity; 
    const el3 = document.getElementById("t4-wind"); 
    el3.textContent = data.wind.speed; 
  })
  .catch(function (err) {
    // show a friendly message or handle the error s
  });                
});