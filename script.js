var allMeals = [];
var shownCount = 0;
var wantedCount = 0;


function connect() {
    var searchButton = document.getElementById("searchButton");

    if (searchButton.disabled) {
        return;
    }

    var mealTitle = document.getElementById("mealBox").value.trim();
    var countBox = document.getElementById("countBox");
    var message = document.getElementById("message");

    if (mealTitle === "") {
        message.textContent = "Please enter a meal name.";
        return;
    }

    if (countBox.value === "" || !countBox.checkValidity()) {
        message.textContent =
            "Please enter a whole number of results, at least 1.";
        return;
    }

    wantedCount = parseInt(countBox.value);

    allMeals = [];
    shownCount = 0;

    document.getElementById("showArea").textContent = "";
    document.getElementById("showAllButton").hidden = true;

    message.textContent = "Searching for meals...";
    searchButton.disabled = true;

    window.scrollTo(0, 0);

    var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(mealTitle)}`;

    fetch(url)
        .then(res => res.json())
        .then(data => display(data))
        .catch(error => {
            searchButton.disabled = false;
            message.textContent =
                "Could not load meals. Please try again.";
        });
}


function display(data) {
    document.getElementById("searchButton").disabled = false;

    if (data.meals === null || data.meals.length === 0) {
        document.getElementById("message").textContent =
            "No meals found. Try another meal name.";
        return;
    }

    allMeals = data.meals;

    showMeals(wantedCount);
}


function showMeals(limit) {
    var container = document.getElementById("showArea");

    for (var i = shownCount; i < allMeals.length && i < limit; i++) {

        var newDiv = document.createElement("div");

        newDiv.classList.add("meal-card");

        newDiv.innerHTML = `
            <img class="meal-image" alt="Meal image">

            <div class="meal-body">
                <p class="meal-id"></p>
                <h3 class="meal-title"></h3>
                <p class="meal-name"></p>

                <h4>Cooking instructions</h4>
                <p class="instructions"></p>
            </div>
        `;

        newDiv.querySelector(".meal-image").src =
            allMeals[i].strMealThumb;

        newDiv.querySelector(".meal-image").alt =
            allMeals[i].strMeal;

        newDiv.querySelector(".meal-id").textContent =
            "Meal ID: " + allMeals[i].idMeal;

        newDiv.querySelector(".meal-title").textContent =
            allMeals[i].strMeal;

        newDiv.querySelector(".meal-name").textContent =
            "Meal Name: " + allMeals[i].strMeal;

        newDiv.querySelector(".instructions").textContent =
            allMeals[i].strInstructions;

        container.appendChild(newDiv);

        shownCount++;
    }

    document.getElementById("message").textContent =
        "Showing " + shownCount + " of " + allMeals.length + " meals.";

    document.getElementById("showAllButton").hidden =
        shownCount >= allMeals.length;
}


function showAll() {
    showMeals(allMeals.length);
}