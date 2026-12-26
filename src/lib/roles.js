const roleColors = {
  Farmer: "#1A6932",
  Processor: "#2F5D8A",
  Lab: "#7A3E8E",
  Distributor: "#9A4A00",
};

export const roleColor = (role) => roleColors[role] || "#65503F";
