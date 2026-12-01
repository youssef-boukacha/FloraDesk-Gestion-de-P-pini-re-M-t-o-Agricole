import { getPlants } from "./api.js";
import { Display } from "./ui.js";
const plantss = await getPlants();
Display(plantss);
