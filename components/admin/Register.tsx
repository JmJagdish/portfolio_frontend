"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Sidebar from "./Sidebar";
import {
  Eye,
  EyeOff,
  User,
  Mail,
  LockKeyhole,
  Phone,
  Calendar,
  Upload,
  ArrowRight,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { registerAdmin } from "@/services/adminServices/admin.service";
import { AxiosError } from "axios";

const schema = z.object({
  name: z.string().trim().min(2, "Enter at least 2 characters"),
  dob: z.string().min(1, "DOB required"),
  email: z.string().trim().email("Enter a valid email address"),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  password: z.string().min(8, "Password must be at least 8 characters").max(20, "Password must be at most 20 characters"),
});

type FormData = z.infer<typeof schema>;

export default function Register() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true);
      setServerError("");
      await registerAdmin({ ...data, profileImage: file ?? undefined });
      router.replace("/admin/login");
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        setServerError(
          error.response?.data?.message ?? error.message ?? "Unable to register the admin account.",
        );
      } else if (error instanceof Error) {
        setServerError(error.message);
      } else {
        setServerError("Error");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background flex">
      <Sidebar />
      <div className="flex-1 grid lg:grid-cols-2">
        <div className="hidden lg:block relative min-h-screen">
          <Image
            src="/admin/admin-login1.png"
            fill
            alt="register"
            className="object-cover"
          />
        </div>
        <div className="flex items-center justify-center p-8">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <div className="mx-auto h-16 w-16 rounded-2xl bg-[#00a8e8]/10 flex items-center justify-center text-[#00a8e8]">
                <ShieldCheck />
              </div>
              <h1 className="text-4xl font-bold mt-4">Admin Register</h1>
            </div>
            <form
              onSubmit={handleSubmit(onSubmit, () =>
                setServerError("Please correct the highlighted fields and try again."),
              )}
              className="space-y-4"
              noValidate
            >
              {(
                [
                  { key: "name", label: "Name", icon: User, type: "text" },
                  {
                    key: "dob",
                    label: "Date of Birth",
                    icon: Calendar,
                    type: "date",
                  },
                  { key: "email", label: "Email", icon: Mail, type: "email" },
                  { key: "mobile", label: "Mobile", icon: Phone, type: "text" },
                ] as {
                  key: keyof FormData;
                  label: string;
                  icon: LucideIcon;
                  type: string;
                }[]
              ).map(({ key, label, icon: Icon, type }) => (
                <div key={String(key)}>
                  <label className="block mb-1">{label}</label>
                  <div className="relative">
                    <Icon
                      className="absolute left-3 top-3 text-slate-400"
                      size={18}
                    />
                    <input
                      type={type}
                      {...register(key)}
                      className="w-full h-11 border rounded-xl pl-10"
                    />
                  </div>
                  {errors[key] && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors[key].message}
                    </p>
                  )}
                </div>
              ))}
              <div>
                <label>Password</label>
                <div className="relative">
                  <LockKeyhole
                    className="absolute left-3 top-3 text-slate-400"
                    size={18}
                  />
                  <input
                    type={show ? "text" : "password"}
                    {...register("password")}
                    className="w-full h-11 border rounded-xl pl-10 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShow(!show)}
                    className="absolute right-3 top-3"
                  >
                    {show ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.password.message}
                  </p>
                )}
              </div>
              <div>
                <label>Profile Image</label>
                <div className="flex items-center gap-3">
                  <label className="border rounded-xl px-4 py-2 cursor-pointer flex items-center gap-2">
                    <Upload size={16} />
                    Choose
                    <input
                      hidden
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          setFile(f);
                          setPreview(URL.createObjectURL(f));
                        }
                      }}
                    />
                  </label>
                  {preview && (
                    <Image
                      src={preview}
                      alt="preview"
                      width={60}
                      height={60}
                      className="rounded-full object-cover"
                    />
                  )}
                </div>
              </div>
              {serverError && <div className="text-red-500">{serverError}</div>}
              <button type="submit" disabled={loading} className="w-full h-12 rounded-full bg-[#00a8e8] text-white flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-60">
                {loading ? "Registering..." : "Register"}
                <ArrowRight size={18} />
              </button>
            </form>
            <p className="mt-6 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link href="/admin/login" className="font-semibold text-[#00a8e8] hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
