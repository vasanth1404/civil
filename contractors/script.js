// Updated script.js with more realistic construction cost estimation

document.getElementById("buildingForm")?.addEventListener("submit", function (e) {
    e.preventDefault();
  
    const area = parseFloat(document.getElementById("area").value);
    const floors = parseInt(document.getElementById("floors").value);
    const type = document.getElementById("buildingType").value;
    const constructionType = document.getElementById("constructionType").value;
    const reqs = document.getElementById("requirements").value;
  
    const builtupArea = area * floors;
    const cementPerSqft = 0.4;
    const steelPerSqft = 2.5;
    const sandPerSqft = 1.5;
    const bricksPerSqft = 6.5;
  
    const cementQty = (cementPerSqft * builtupArea).toFixed(1) + " bags";
    const steelQty = (steelPerSqft * builtupArea).toFixed(1) + " kg";
    const sandQty = (sandPerSqft * builtupArea).toFixed(1) + " cu.ft";
    const bricksQty = Math.round(bricksPerSqft * builtupArea) + " bricks";
  
    let ratePerSqft;
    switch (constructionType) {
      case "Basic":
        ratePerSqft = 1200;
        break;
      case "Standard":
        ratePerSqft = 1500;
        break;
      case "Premium":
        ratePerSqft = 1800;
        break;
      case "Executive":
        ratePerSqft = 2000;
        break;
    }
  
    const materialCost = (ratePerSqft * builtupArea * 0.6).toFixed(2);
    const labourCost = (ratePerSqft * builtupArea * 0.25).toFixed(2);
    const plumbingCost = (ratePerSqft * builtupArea * 0.07).toFixed(2);
    const electricalCost = (ratePerSqft * builtupArea * 0.08).toFixed(2);
    const grandTotal = (
      parseFloat(materialCost) +
      parseFloat(labourCost) +
      parseFloat(plumbingCost) +
      parseFloat(electricalCost)
    ).toFixed(2);
  
    localStorage.setItem("estimateData", JSON.stringify({
      builtupArea: builtupArea + " sq.ft",
      cementQty,
      steelQty,
      sandQty,
      bricksQty,
      materialCost: "₹" + materialCost,
      labourCost: "₹" + labourCost,
      plumbingCost: "₹" + plumbingCost,
      electricalCost: "₹" + electricalCost,
      grandTotal: "₹" + grandTotal,
      req: reqs
    }));
  
    window.location.href = "output.html";
  });
  
  // Output Page Loader
  window.addEventListener("DOMContentLoaded", () => {
    const data = JSON.parse(localStorage.getItem("estimateData"));
    if (!data) return;
  
    document.getElementById("builtupArea").textContent = data.builtupArea;
    document.getElementById("cementQty").textContent = data.cementQty;
    document.getElementById("steelQty").textContent = data.steelQty;
    document.getElementById("sandQty").textContent = data.sandQty;
    document.getElementById("bricksQty").textContent = data.bricksQty;
    document.getElementById("materialCost").textContent = data.materialCost;
    document.getElementById("labourCost").textContent = data.labourCost;
    document.getElementById("plumbingCost").textContent = data.plumbingCost;
    document.getElementById("electricalCost").textContent = data.electricalCost;
    document.getElementById("grandTotal").textContent = data.grandTotal;
    document.getElementById("req").textContent = data.req;
  
    const contractorsList = document.getElementById("contractorsList");
    ["ABC Constructions", "BuildWell Pvt Ltd", "DreamHouse Contractors"].forEach(name => {
      const li = document.createElement("li");
      li.textContent = name;
      contractorsList.appendChild(li);
    });
  });
  