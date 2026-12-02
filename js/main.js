import { getPlants } from "./api.js";
import { Display, calculatedKPIs } from "./ui.js";
import { validation } from "./validation.js";
const plantss = await getPlants();
Display(plantss);
calculatedKPIs(plantss);
validation();
