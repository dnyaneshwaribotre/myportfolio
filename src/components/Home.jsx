// export default function Home({ username }) {
//   return (
//     <div className="p-6 text-center">
//       <h1 className="text-4xl font-bold mb-4">
//         Welcome to {username}'s Portfolio
//       </h1>
//       <p className="text-xl">Explore projects and learn more about me.</p>
//     </div>
//   );
// }
export default function Home({ username }) {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center px-6 py-10">

      {/* Header Section */}
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        Welcome to {username}'s Portfolio 👋
      </h1>

      <p className="text-lg text-gray-600 max-w-xl text-center mb-10">
        I'm a passionate developer who loves building modern web applications.
        Explore my work, skills, and services.
      </p>

      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 w-full max-w-4xl">

        <div className="p-6 bg-white shadow-lg rounded-xl hover:shadow-2xl transition">
          <h2 className="text-2xl font-semibold text-blue-600 mb-2">Projects</h2>
          <p className="text-gray-600">See my latest web and software projects.</p>
        </div>

        <div className="p-6 bg-white shadow-lg rounded-xl hover:shadow-2xl transition">
          <h2 className="text-2xl font-semibold text-green-600 mb-2">Skills</h2>
          <p className="text-gray-600">Checkout the technologies I use.</p>
        </div>

        <div className="p-6 bg-white shadow-lg rounded-xl hover:shadow-2xl transition">
          <h2 className="text-2xl font-semibold text-purple-600 mb-2">Services</h2>
          <p className="text-gray-600">See what I can help you build.</p>
        </div>

      </div>
    </div>
  );
}
