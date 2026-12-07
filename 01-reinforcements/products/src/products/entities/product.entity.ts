interface Props {
  id: string;
  name: string;
  description?: string;
  price: number;
}

interface UpdateProductFields {
  name?: string; 
  description?: string; 
  price?: number;
}

export class Product {
  public id: string;
  public name: string;
  public description?: string;
  public price: number;

  constructor(props: Props) {
    this.id = props.id;
    this.name = props.name;
    this.description = props.description;
    this.price = props.price;
  }

  update(fields: UpdateProductFields) {
    this.name = fields.name ?? this.name;
    this.description = fields.description ?? this.description;
    this.price = fields.price ?? this.price;
  }
}
