"use client";
import { useState } from "react";
import { Mail, Lock, ArrowLeft } from "lucide-react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import Input from "@/components/Input";
import { loginApi } from "../redux/slices/auth";
import Loading from "@/components/Loading";
import NotExist from "@/components/NotExist";
import { useSelector } from "react-redux";
import Image from "next/image";
import { assets } from "../assets/assets";

export default function page() {

  const router = useRouter()

  const dispatch = useDispatch()
  const {loading,error} = useSelector(state => state.auth)
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginApi({ form, router }))
  };

  if (loading) return <Loading />


  return (
    <div className="min-h-screen flex items-center justify-center gap-20 bg-primary">
      <Image src={assets.ilustration} alt="ilustration" className="hidden md:block w-[500px] h-1/2 object-contain" />
      <div className="backdrop-blur-xl bg-white/10 p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl text-white font-bold text-center mb-6">🔐 Login</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <Input icon={Mail} type="email" name="email" placeholder="Your Email" value={form.email} onChange={handleChange} />

          {/* Password */}
          <Input icon={Lock} type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} />
          
          <button
            type="submit"
            className="w-full py-2 rounded-lg font-semibold text-white bg-indigo-700 hover:bg-indigo-800 transition"
          >
            Login 🚀
          </button>
          <div className="flex justify-between">
            <p className="text-white">Don't have an account?</p>
            <p onClick={() => router.push("/register")} className="text-white border-b-2 border-white hover:text-gray-300 transition cursor-pointer">Register</p>
          </div>
        </form>
      </div>
      <button onClick={() => router.push("/")} 
      className="text-white hover:text-gray-300 flex items-center gap-2 
      transition cursor-pointer absolute top-5 left-5">
      <ArrowLeft/>
      Back
      </button>
    </div>
  );
}
