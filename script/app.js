const barsContainer = document.getElementById("bars-container");

const speedInput = document.getElementById("speed");
const elementsInput = document.getElementById("elements");
const algorithmSelect = document.getElementById("algorithm");
const orderSelect = document.getElementById("order");

const speedValue = document.getElementById("speed-value");
const elementsValue = document.getElementById("elements-value");

const startButton = document.getElementById("start-btn");
const stopButton = document.getElementById("stop-btn");
const resetButton = document.getElementById("reset-btn");
const restartButton = document.getElementById("restart-btn");

const comparisonCount = document.getElementById("comparison-count");
const swapCount = document.getElementById("swap-count");
const statusText = document.getElementById("status-text");

const algorithmTitle = document.getElementById("algorithm-title");
const algorithmDescription = document.getElementById(
    "algorithm-description"
);
const bestComplexity = document.getElementById("best-complexity");
const averageComplexity = document.getElementById(
    "average-complexity"
);
const worstComplexity = document.getElementById("worst-complexity");
const spaceComplexity = document.getElementById("space-complexity");
const themeToggle = document.getElementById("theme-toggle");

let values = [];
let comparisons = 0;
let swaps = 0;
let isSorting = false;
let shouldStop = false;

const algorithmDetails = {
    bubble: {
        title: "Bubble Sort",
        description:
            "Bubble Sort repeatedly compares adjacent elements and swaps them when they are in the wrong order.",
        best: "O(n)",
        average: "O(n²)",
        worst: "O(n²)",
        space: "O(1)"
    },

    selection: {
        title: "Selection Sort",
        description:
            "Selection Sort repeatedly finds the smallest or largest remaining element and moves it into its correct position.",
        best: "O(n²)",
        average: "O(n²)",
        worst: "O(n²)",
        space: "O(1)"
    },

    insertion: {
        title: "Insertion Sort",
        description:
            "Insertion Sort builds the sorted section one item at a time by inserting each element into its correct position.",
        best: "O(n)",
        average: "O(n²)",
        worst: "O(n²)",
        space: "O(1)"
    },

    heap: {
        title: "Heap Sort",
        description:
            "Heap Sort uses a binary heap to repeatedly move the largest or smallest element into its final position.",
        best: "O(n log n)",
        average: "O(n log n)",
        worst: "O(n log n)",
        space: "O(1)"
    },

    shell: {
        title: "Shell Sort",
        description:
            "Shell Sort improves Insertion Sort by comparing elements separated by gradually reducing gaps.",
        best: "O(n log n)",
        average: "Depends on gap sequence",
        worst: "O(n²)",
        space: "O(1)"
    },

    merge: {
    title: "Merge Sort",
    description:
        "Merge Sort divides the array into smaller parts, sorts them, and then merges them back together in order.",
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
    space: "O(n)"
},

quick: {
    title: "Quick Sort",
    description:
        "Quick Sort selects a pivot and divides the array into elements smaller and larger than the pivot.",
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n²)",
    space: "O(log n)"
}
};

function createRandomArray() {
    const count = Number(elementsInput.value);

    values = Array.from(
        { length: count },
        () => Math.floor(Math.random() * 90) + 10
    );

    comparisons = 0;
    swaps = 0;

    updateStatistics();
    renderBars();
    setStatus("Ready");
}

function renderBars(highlighted = [], swapping = [], sorted = []) {
    barsContainer.innerHTML = "";

    const maximumValue = Math.max(...values);

    values.forEach((value, index) => {
        const bar = document.createElement("div");
        const heightPercentage = (value / maximumValue) * 100;

        bar.className = "bar";
        bar.style.height = `${heightPercentage}%`;
        bar.textContent = value;

        if (highlighted.includes(index)) {
            bar.classList.add("comparing");
        }

        if (swapping.includes(index)) {
            bar.classList.add("swapping");
        }

        if (sorted.includes(index)) {
            bar.classList.add("sorted");
        }

        barsContainer.appendChild(bar);
    });
}

function getDelay() {
    return 510 - Number(speedInput.value) * 5;
}

function sleep(milliseconds) {
    return new Promise((resolve) => {
        setTimeout(resolve, milliseconds);
    });
}

function isOutOfOrder(first, second) {
    const order = orderSelect.value;

    if (order === "asc") {
        return first > second;
    }

    return first < second;
}

function updateStatistics() {
    comparisonCount.textContent = comparisons;
    swapCount.textContent = swaps;
}

function setStatus(message) {
    statusText.textContent = message;
}

function setControlsDuringSorting(disabled) {
    startButton.disabled = disabled;
    stopButton.disabled = !disabled;

    speedInput.disabled = disabled;
    elementsInput.disabled = disabled;
    algorithmSelect.disabled = disabled;
    orderSelect.disabled = disabled;

    resetButton.disabled = disabled;
    restartButton.disabled = disabled;
}

function updateAlgorithmInformation() {
    const details = algorithmDetails[algorithmSelect.value];

    algorithmTitle.textContent = details.title;
    algorithmDescription.textContent = details.description;
    bestComplexity.textContent = details.best;
    averageComplexity.textContent = details.average;
    worstComplexity.textContent = details.worst;
    spaceComplexity.textContent = details.space;
}

async function bubbleSort() {
    const sortedIndices = [];

    for (let i = 0; i < values.length - 1; i += 1) {
        let swappedInPass = false;

        for (let j = 0; j < values.length - 1 - i; j += 1) {
            if (shouldStop) {
                return false;
            }

            comparisons += 1;
            updateStatistics();

            renderBars([j, j + 1], [], sortedIndices);
            await sleep(getDelay());

            if (isOutOfOrder(values[j], values[j + 1])) {
                [values[j], values[j + 1]] = [
                    values[j + 1],
                    values[j]
                ];

                swaps += 1;
                swappedInPass = true;
                updateStatistics();

                renderBars([], [j, j + 1], sortedIndices);
                await sleep(getDelay());
            }
        }

        sortedIndices.push(values.length - 1 - i);

        if (!swappedInPass) {
            break;
        }
    }

    return true;
}

async function selectionSort() {
    for (let i = 0; i < values.length - 1; i += 1) {
        let selectedIndex = i;

        for (let j = i + 1; j < values.length; j += 1) {
            if (shouldStop) {
                return false;
            }

            comparisons += 1;
            updateStatistics();

            renderBars([selectedIndex, j]);
            await sleep(getDelay());

            const shouldSelect =
                orderSelect.value === "asc"
                    ? values[j] < values[selectedIndex]
                    : values[j] > values[selectedIndex];

            if (shouldSelect) {
                selectedIndex = j;
            }
        }

        if (selectedIndex !== i) {
            [values[i], values[selectedIndex]] = [
                values[selectedIndex],
                values[i]
            ];

            swaps += 1;
            updateStatistics();

            renderBars([], [i, selectedIndex]);
            await sleep(getDelay());
        }
    }

    return true;
}

async function insertionSort() {
    for (let i = 1; i < values.length; i += 1) {
        const currentValue = values[i];
        let j = i - 1;

        while (j >= 0) {
            if (shouldStop) {
                return false;
            }

            comparisons += 1;
            updateStatistics();

            renderBars([j, j + 1]);
            await sleep(getDelay());

            const shouldMove =
                orderSelect.value === "asc"
                    ? values[j] > currentValue
                    : values[j] < currentValue;

            if (!shouldMove) {
                break;
            }

            values[j + 1] = values[j];
            swaps += 1;
            updateStatistics();

            renderBars([], [j, j + 1]);
            await sleep(getDelay());

            j -= 1;
        }

        values[j + 1] = currentValue;
    }

    return true;
}

async function heapify(length, rootIndex) {
    let selected = rootIndex;
    const left = 2 * rootIndex + 1;
    const right = 2 * rootIndex + 2;

    const shouldReplace = (childIndex, currentIndex) => {
        if (orderSelect.value === "asc") {
            return values[childIndex] > values[currentIndex];
        }

        return values[childIndex] < values[currentIndex];
    };

    if (left < length) {
        comparisons += 1;
        updateStatistics();

        if (shouldReplace(left, selected)) {
            selected = left;
        }
    }

    if (right < length) {
        comparisons += 1;
        updateStatistics();

        if (shouldReplace(right, selected)) {
            selected = right;
        }
    }

    if (selected !== rootIndex) {
        if (shouldStop) {
            return false;
        }

        [values[rootIndex], values[selected]] = [
            values[selected],
            values[rootIndex]
        ];

        swaps += 1;
        updateStatistics();

        renderBars([], [rootIndex, selected]);
        await sleep(getDelay());

        return heapify(length, selected);
    }

    return true;
}

async function heapSort() {
    for (
        let i = Math.floor(values.length / 2) - 1;
        i >= 0;
        i -= 1
    ) {
        const completed = await heapify(values.length, i);

        if (!completed) {
            return false;
        }
    }

    for (let end = values.length - 1; end > 0; end -= 1) {
        if (shouldStop) {
            return false;
        }

        [values[0], values[end]] = [values[end], values[0]];

        swaps += 1;
        updateStatistics();

        renderBars([], [0, end]);
        await sleep(getDelay());

        const completed = await heapify(end, 0);

        if (!completed) {
            return false;
        }
    }

    return true;
}

async function shellSort() {
    for (
        let gap = Math.floor(values.length / 2);
        gap > 0;
        gap = Math.floor(gap / 2)
    ) {
        for (let i = gap; i < values.length; i += 1) {
            const currentValue = values[i];
            let j = i;

            while (j >= gap) {
                if (shouldStop) {
                    return false;
                }

                comparisons += 1;
                updateStatistics();

                renderBars([j, j - gap]);
                await sleep(getDelay());

                const shouldMove =
                    orderSelect.value === "asc"
                        ? values[j - gap] > currentValue
                        : values[j - gap] < currentValue;

                if (!shouldMove) {
                    break;
                }

                values[j] = values[j - gap];
                swaps += 1;
                updateStatistics();

                renderBars([], [j, j - gap]);
                await sleep(getDelay());

                j -= gap;
            }

            values[j] = currentValue;
        }
    }

    return true;
}

async function merge(left, middle, right) {
    const leftPart = values.slice(left, middle + 1);
    const rightPart = values.slice(middle + 1, right + 1);

    let leftIndex = 0;
    let rightIndex = 0;
    let currentIndex = left;

    while (
        leftIndex < leftPart.length &&
        rightIndex < rightPart.length
    ) {
        if (shouldStop) {
            return false;
        }

        comparisons += 1;
        updateStatistics();

        renderBars([currentIndex]);
        await sleep(getDelay());

        const takeFromLeft =
            orderSelect.value === "asc"
                ? leftPart[leftIndex] <= rightPart[rightIndex]
                : leftPart[leftIndex] >= rightPart[rightIndex];

        if (takeFromLeft) {
            values[currentIndex] = leftPart[leftIndex];
            leftIndex += 1;
        } else {
            values[currentIndex] = rightPart[rightIndex];
            rightIndex += 1;
        }

        swaps += 1;
        updateStatistics();

        renderBars([], [currentIndex]);
        await sleep(getDelay());

        currentIndex += 1;
    }

    while (leftIndex < leftPart.length) {
        if (shouldStop) {
            return false;
        }

        values[currentIndex] = leftPart[leftIndex];

        leftIndex += 1;
        currentIndex += 1;

        swaps += 1;
        updateStatistics();

        renderBars([], [currentIndex - 1]);
        await sleep(getDelay());
    }

    while (rightIndex < rightPart.length) {
        if (shouldStop) {
            return false;
        }

        values[currentIndex] = rightPart[rightIndex];

        rightIndex += 1;
        currentIndex += 1;

        swaps += 1;
        updateStatistics();

        renderBars([], [currentIndex - 1]);
        await sleep(getDelay());
    }

    return true;
}

async function mergeSortRecursive(left, right) {
    if (left >= right) {
        return true;
    }

    if (shouldStop) {
        return false;
    }

    const middle = Math.floor((left + right) / 2);

    const leftCompleted = await mergeSortRecursive(left, middle);

    if (!leftCompleted) {
        return false;
    }

    const rightCompleted = await mergeSortRecursive(
        middle + 1,
        right
    );

    if (!rightCompleted) {
        return false;
    }

    return merge(left, middle, right);
}

async function mergeSort() {
    return mergeSortRecursive(0, values.length - 1);
}

async function partition(low, high) {
    const pivotValue = values[high];
    let smallerIndex = low - 1;

    for (let currentIndex = low; currentIndex < high; currentIndex += 1) {
        if (shouldStop) {
            return null;
        }

        comparisons += 1;
        updateStatistics();

        renderBars([currentIndex, high]);
        await sleep(getDelay());

        const belongsOnLeft =
            orderSelect.value === "asc"
                ? values[currentIndex] <= pivotValue
                : values[currentIndex] >= pivotValue;

        if (belongsOnLeft) {
            smallerIndex += 1;

            if (smallerIndex !== currentIndex) {
                [values[smallerIndex], values[currentIndex]] = [
                    values[currentIndex],
                    values[smallerIndex]
                ];

                swaps += 1;
                updateStatistics();

                renderBars([], [smallerIndex, currentIndex]);
                await sleep(getDelay());
            }
        }
    }

    const pivotIndex = smallerIndex + 1;

    if (pivotIndex !== high) {
        [values[pivotIndex], values[high]] = [
            values[high],
            values[pivotIndex]
        ];

        swaps += 1;
        updateStatistics();

        renderBars([], [pivotIndex, high]);
        await sleep(getDelay());
    }

    return pivotIndex;
}

async function quickSortRecursive(low, high) {
    if (low >= high) {
        return true;
    }

    if (shouldStop) {
        return false;
    }

    const pivotIndex = await partition(low, high);

    if (pivotIndex === null) {
        return false;
    }

    const leftCompleted = await quickSortRecursive(
        low,
        pivotIndex - 1
    );

    if (!leftCompleted) {
        return false;
    }

    return quickSortRecursive(pivotIndex + 1, high);
}

async function quickSort() {
    return quickSortRecursive(0, values.length - 1);
}

async function startSorting() {
    if (isSorting) {
        return;
    }

    isSorting = true;
    shouldStop = false;
    comparisons = 0;
    swaps = 0;

    updateStatistics();
    setControlsDuringSorting(true);
    setStatus("Sorting");

    let completed = false;

    switch (algorithmSelect.value) {
        case "bubble":
            completed = await bubbleSort();
            break;

        case "selection":
            completed = await selectionSort();
            break;

        case "insertion":
            completed = await insertionSort();
            break;

        case "heap":
            completed = await heapSort();
            break;

        case "shell":
            completed = await shellSort();
            break;
        
        case "merge":
             completed = await mergeSort();
             break;

case "quick":
    completed = await quickSort();
    break;

        default:
            completed = false;
    }

    if (completed && !shouldStop) {
        renderBars([], [], values.map((_, index) => index));
        setStatus("Completed");
    } else {
        renderBars();
        setStatus("Stopped");
    }

    isSorting = false;
    setControlsDuringSorting(false);
}

function stopSorting() {
    shouldStop = true;
    stopButton.disabled = true;
    setStatus("Stopping");
}

function resetVisualizer() {
    shouldStop = true;
    createRandomArray();
}

function restartVisualizer() {
    shouldStop = true;

    setTimeout(() => {
        createRandomArray();
        startSorting();
    }, 100);
}

speedInput.addEventListener("input", () => {
    speedValue.textContent = speedInput.value;
});

elementsInput.addEventListener("input", () => {
    elementsValue.textContent = elementsInput.value;
    createRandomArray();
});

algorithmSelect.addEventListener(
    "change",
    updateAlgorithmInformation
);

startButton.addEventListener("click", startSorting);
stopButton.addEventListener("click", stopSorting);
resetButton.addEventListener("click", resetVisualizer);
restartButton.addEventListener("click", restartVisualizer);

speedValue.textContent = speedInput.value;
elementsValue.textContent = elementsInput.value;

updateAlgorithmInformation();
createRandomArray();
function updateThemeButton() {
    const isDarkMode = document.body.classList.contains("dark-mode");

    themeToggle.textContent = isDarkMode
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";
}

function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    const selectedTheme = document.body.classList.contains("dark-mode")
        ? "dark"
        : "light";

    localStorage.setItem("visualizer-theme", selectedTheme);

    updateThemeButton();
}

function loadSavedTheme() {
    const savedTheme = localStorage.getItem("visualizer-theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    updateThemeButton();
}

themeToggle.addEventListener("click", toggleTheme);

loadSavedTheme();