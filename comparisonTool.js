const compareBtn = document.getElementById("compare-btn");
const clearBtn = document.getElementById("clear-btn");

compareBtn.addEventListener("click", function () {
    const expected = document.getElementById("expected").value.trim();
    const actual = document.getElementById("actual").value.trim();
    const result = document.getElementById("result");

    // Remove previous results
    result.innerHTML = "";
    result.className = "";

    // Validation for empty text areas
    if (expected === "" && actual === "") {
        let li = document.createElement("li");
        li.innerText = "Please enter text in both text areas.";
        result.appendChild(li);
        return;
    }

    // Split text into lines
    const expectedLines = expected.split("\n");
    const actualLines = actual.split("\n");

    let differencesFound = false;

    // Compare line by line
    for (let i = 0; i < Math.max(expectedLines.length, actualLines.length); i++) {
        if (expectedLines[i] !== actualLines[i]) {
            differencesFound = true;

            let list = document.createElement("li");
            list.innerText = `Line ${i + 1}: Expected "${expectedLines[i] || ""}" but got "${actualLines[i] || ""}"`;
            result.appendChild(list);
        }
    }

    // Check line count difference
    if (expectedLines.length !== actualLines.length) {
        differencesFound = true;

        let list = document.createElement("list");
        list.innerText = `Number of lines differs: Expected ${expectedLines.length}, Actual ${actualLines.length}`;
        result.appendChild(list);
    }

    // Add class and message
    if (differencesFound) {
        result.classList.add("change");

        let messageg = document.createElement("li");
        messageg.innerText = "These two texts are different";
        result.insertBefore(messageg, result.firstChild);
    } else {
        result.classList.add("nochange");

        let li = document.createElement("li");
        li.innerText = "No differences are found between the texts";
        result.appendChild(li);
    }
});

// this is the Clear button
clearBtn.addEventListener("click", function () {
    document.getElementById("expected").value = "";
    document.getElementById("actual").value = "";

    const result = document.getElementById("result");
    result.innerHTML = "";
    result.className = "";
});