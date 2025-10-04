export class Inicio_back{
  title: string;
  price: number;
  description : string;
  categoryId : number;
  images : string[];

    constructor(inicioRegister: Inicio_back){
    this.title = inicioRegister.title;
    this.price = inicioRegister.price;
    this.description = inicioRegister.description;
    this.categoryId = inicioRegister.categoryId;
    this.images = inicioRegister.images || ["https://placeimg.com/64incioRegister"];
}
}