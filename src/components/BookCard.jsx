import Image from "next/image";
import Link from "next/link";

const BookCard = ({ book }) => {
  const {
    id,
    title,
    price,
    description,
    category,
    stock,
    image,
    pages,
    author,
  } = book;

  return (
    <div>
      <div className="card-body">
        <Image src={image} alt={title} width={300} height={300} />
        <h2 className="card-title">{title}</h2>
        <p>Author: {author}</p>
        <p>Category: {category}</p>
        <p>Pages: {pages} </p>
        <p>Description: {description}</p>
        <p>Price: ${price}</p>
        <p>Stock: {stock}</p>
        <div className="justify-end card-actions">
          <Link href={`/books/${book.id}`} className="btn btn-primary">
            Show Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
