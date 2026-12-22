document.addEventListener("DOMContentLoaded", () => {
  const overX = document.getElementById("over-x");
  const overY = document.getElementById("over-y");
  const overZ = document.getElementById("over-z");
  const netherX = document.getElementById("nether-x");
  const netherY = document.getElementById("nether-y");
  const netherZ = document.getElementById("nether-z");

  const updateFromOverworld = () => {
    netherX.value = overX.value !== "" ? Math.floor(Number(overX.value) / 8) : "";
    netherY.value = overY.value !== "" ? Math.floor(Number(overY.value)) : "";
    netherZ.value = overZ.value !== "" ? Math.floor(Number(overZ.value) / 8) : "";
  };
  const updateFromNether = () => {
    overX.value = netherX.value !== "" ? Math.floor(Number(netherX.value) * 8) : "";
    overY.value = netherY.value !== "" ? Math.floor(Number(netherY.value)) : "";
    overZ.value = netherZ.value !== "" ? Math.floor(Number(netherZ.value) * 8) : "";
  };

  [overX, overY, overZ].forEach((input) => {
    input?.addEventListener("input", updateFromOverworld);
  });
  [netherX, netherY, netherZ].forEach((input) => {
    input?.addEventListener("input", updateFromNether);
  });
});
