// const getFoods = async () => {
//   const res = await fetch("https://phi-lab-server.vercel.app/api/v1/lab/foods");
//   return res.json();
// };

const getFoods = async () => {
  const res = await fetch("https://phi-lab-server.vercel.app/api/v1/lab/foods");

  if (!res.ok) {
    throw new Error("Failed to fetch foods");
  }

  return res.json();
};

// const getFoods = async () => {
//   try {
//     const res = await fetch(
//       "https://phi-lab-server.vercel.app/api/v1/lab/foods",
//     );
//     return res.json();
//   } catch (err) {
//     throw new Error("Failed to fetch foods");
//   }
// };

const PostsPage = async () => {
  // const res = await fetch("https://phi-lab-server.vercel.app/api/v1/lab/foods");
  // const data = await res.json();
  // const foods = data.data;

  const data = await getFoods();
  const foods = data.data;

  return (
    <div>
      <h2>Foods are coming soon: {foods.length} </h2>
    </div>
  );
};

export default PostsPage;
