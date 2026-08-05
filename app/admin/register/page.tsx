import { Metadata } from "next";
import Register from "@/components/admin/Register";

export const metadata: Metadata = {
  title: "Jagdish Portfolio | Admin Registration",
  description: "Admin Registration Page",
};

export default function register() {
  return (
    <main>
      <Register />
    </main>
  );
}
