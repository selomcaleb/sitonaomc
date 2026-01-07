let selectedBank = null;
let selectedOMC = null;

const data = {
  ecobank: {
    goil: {
      name: "Goil PLC",
      account: "1441000283771",
      branch: "Head Office"
    },
    shell: {
      name: "Vivo Energy Ghana Limited",
      account: "1441000073378",
      branch: "Head Office"
    },
    total: {
      name: "Total Energies Marketing Ghana PLC",
      account: "1441002133044",
      branch: "Head Office"
    }
  },
  stanbic: {
    goil: {
      name: "Goil PLC",
      account: "9040003024770",
      branch: "Movenpic"
    },
   shell: {
      name: "Vivo Energy Ghana Limited",
      account: "9040007488038",
      branch: "Airport City"
    },
    total: {
      name: "Total Energies Marketing Ghana PLC",
      account: "9040002379311",
      branch: "Head Office"
    }
},
  gcb: {
    total: {
      name: "Total Energies Ghana",
      account: "XXXXXXXXXX",
      branch: "N/A"
    },
    goil: {
      name: "Goil PLC",
      account: "1171130024090",
      branch: "N/A"
    },
   shell: {
      name: "Vivo Energy Ghana Limited",
      account: "1011130000895",
      branch: "N/A"
    },
  }
};

document.querySelectorAll(".bank-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    selectedBank = btn.dataset.bank;
    updateDetails();
  });
});

document.querySelectorAll(".omc-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    selectedOMC = btn.dataset.omc;
    updateDetails();
  });
});

function updateDetails() {
  const card = document.getElementById("details-card");

  if (!selectedBank || !selectedOMC) {
    card.innerHTML = "<p>Please select both a bank and an OMC.</p>";
    return;
  }

  const info = data[selectedBank]?.[selectedOMC];

  if (!info) {
    card.innerHTML = "<p>No payment information available.</p>";
    return;
  }

  card.innerHTML = `
    <p><strong>Account Name:</strong> ${info.name}</p>
    <p><strong>Account Number:</strong> ${info.account}</p>
    <p><strong>Branch:</strong> ${info.branch}</p>
  `;
}
