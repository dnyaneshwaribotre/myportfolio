export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white py-4 shadow-lg">
      <ul className="flex justify-center gap-10 text-lg font-semibold">
        <li className="hover:text-yellow-300 transition">Home</li>
        <li className="hover:text-yellow-300 transition">Projects</li>
        <li className="hover:text-yellow-300 transition">About</li>
        <li className="hover:text-yellow-300 transition">Contact</li>
        <li className="hover:text-yellow-300 transition">Skills</li>
        <li className="hover:text-yellow-300 transition">Services</li>
      </ul>
    </nav>
  );
}
