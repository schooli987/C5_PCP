
/* CONSTANTS */
const KCAL_PROTEIN = 4;
const KCAL_FAT     = 9;
const KCAL_CARB    = 4;

/* DOM */
const proteinSlider = document.getElementById("proteinSlider");
const fatSlider     = document.getElementById("fatSlider");
const carbSlider    = document.getElementById("carbSlider");

const proteinValue  = document.getElementById("proteinValue");
const fatValue      = document.getElementById("fatValue");
const carbValue     = document.getElementById("carbValue");

const displayProtein = document.getElementById("displayProtein");
const displayFat     = document.getElementById("displayFat");
const displayCarb    = document.getElementById("displayCarb");
const displayTotal   = document.getElementById("displayTotal");


/* FUNCTION: Calculate Calories */
function calculateCalories(protein, fat, carb) {
  const proteinKcal = protein * KCAL_PROTEIN;
  const fatKcal     = fat * KCAL_FAT;
  const carbKcal    = carb * KCAL_CARB;

  const total = proteinKcal + fatKcal + carbKcal;

  return {
    proteinKcal,
    fatKcal,
    carbKcal,
    total
  };
}


/* FUNCTION: Update UI */
function updateUI() {
  const p = parseInt(proteinSlider.value);
  const f = parseInt(fatSlider.value);
  const c = parseInt(carbSlider.value);

  // Show grams
  proteinValue.textContent = p;
  fatValue.textContent     = f;
  carbValue.textContent    = c;

  const result = calculateCalories(p, f, c);


  // Display results
  displayProtein.textContent = result.proteinKcal + " kcal";
  displayFat.textContent     = result.fatKcal + " kcal";
  displayCarb.textContent    = result.carbKcal + " kcal";
  displayTotal.textContent   = result.total + " kcal";

}

/* EVENT */
proteinSlider.addEventListener("input", updateUI);
fatSlider.addEventListener("input", updateUI);
carbSlider.addEventListener("input", updateUI);

/* INIT */
updateUI();