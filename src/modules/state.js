export let isCelsius = true;
export let currentData = null;

export function toggleUnitState() {
  isCelsius = !isCelsius;
}

export function setCurrentData(data) {
  currentData = data;
}
