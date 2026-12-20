import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <Link href="/">Home</Link> {" | "} <Link href="/product">Products</Link>{" "}
      {" | "}
      <Link href="/sales">Sales</Link>
      {" | "}
      <Link href="/products/new">Add product</Link>
    </nav>
  );
}
