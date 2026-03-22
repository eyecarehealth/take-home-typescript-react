export enum Category {
  MEAL = "meal",
  DRINK = "drink",
  DESSERT = "dessert",
  SIDE = "side",
}

export const getProductCategoryDisplay = (status: Category): string => {
  const display: { [status: string]: string } = {
    meal: "Refeição",
    drink: "Bebida",
    dessert: "Sobremesa",
    side: "Acompanhamento",
  };
  return display[status];
};

export const getProductCategoryColor = (status: Category): string => {
  const colors: { [status: string]: string } = {
    meal: "#4CAF50",
    drink: "#2196F3",
    dessert: "#E91E63",
    side: "#FF9800"  
  };

  return colors[status];
};