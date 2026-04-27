import BookCard from "@/components/BookCard";
/**
 * ( cache: no-store -> It will fetch the data on every request, and it will not cache the data. SSR -> Server Side Rendering)
 *
 * ( cache: force-cache -> It will cache the data and it will not fetch the data on every request. SSG -> Static Site Generate )
 *
 * ( revalidate: 20 -> It will cache the data for 20 seconds, and it will fetch the data after 20 seconds. ISR -> Incremental Static Regeneration )
 */

const BooksPage = async () => {
  //   const res = await fetch("http://localhost:5000/books", { cache: "no-store" });

  //   const res = await fetch("http://localhost:5000/books", {
  //     cache: "force-cache",
  //   });

  const res = await fetch("http://localhost:5000/books", {
    next: { revalidate: 9 },
  });
  const books = await res.json();
  return (
    <div>
      <h2>Books: {books.length} </h2>
      <div className="w-11/12 mx-auto grid grid-cols-3 gap-4">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
};

export default BooksPage;
