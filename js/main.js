import { getPlants } from "./api.js";
import { Display, calculatedKPIs } from "./ui.js";
const plantss = await getPlants();
Display(plantss);
calculatedKPIs(plantss);
