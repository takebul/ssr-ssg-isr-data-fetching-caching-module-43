import Image from "next/image";

const ProductCard = ({ product }) => {
  const { id, name, price, description, brand, category, stock, image } =
    product;

  return (
    <div>
      <div className="card bg-base-100 card-md shadow-sm">
        <div className="card-body">
          <Image src={image} alt={name} width={300} height={300} />
          <h2 className="card-title">{name}</h2>
          <p>Brand: {brand}</p>
          <p>Category: {category}</p>
          <p>Description: {description}</p>
          <p>Price: ${price}</p>
          <p>Stock: {stock}</p>
          <div className="justify-end card-actions">
            <button className="btn btn-primary">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
