"use client";
import { useState } from "react";
import { User, Lock, Mail, PhoneCall, ArrowLeft } from "lucide-react";
import { registerApi } from "../redux/slices/auth";
import { useRouter } from "next/navigation";
import Input from "@/components/Input";
import Select from "@/components/Select";
import { useDispatch, useSelector } from "react-redux";
import Loading from "@/components/Loading";
import Image from "next/image";
import {assets} from "../assets/assets"

export default function page() {

  const {loading,error} = useSelector(state => state.auth)
  const dispatch = useDispatch()
  const [form, setForm] = useState(
    { name: "",
      email: "", 
      password: "" ,
      studentPhone:"",
      parentPhone:"",
      level:"",
      department:"",
      gender:""
    }
  );

  const optionsDepartment = [
    {
    label:"علمي علوم",
    value:"علمي علوم"
    },
    {
      label:"علمي رياضه",
    value:"علمي رياضه"
    },
    {
    label:"ادبي",
    value:"ادبي"
    }
  ]
  const options = [
    {
    label:"الصف الاول الثانوي",
    value:"الصف الاول الثانوي"
    },
    {
      label:"الصف الثاني الثانوي",
    value:"الصف الثاني الثانوي"
    },
    {
    label:"الصف الثالث الثانوي",
    value:"الصف الثالث الثانوي"
    }
  ]

  const optionsGender =[
    {
    label:"ذكر",
    value:"ذكر"
    },
    {
    label:"انثي",
    value:"انثي"
    }
  ]

  const router = useRouter()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(registerApi({ form, router }))
  };

  if (loading) return <Loading />



  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-20 bg-primary">
      <Image src={assets.ilustration} alt="ilustration" className="hidden md:block w-[500px] h-1/2 object-contain" />
      <div className="backdrop-blur-xl bg-white/10 p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl text-white font-bold text-center mb-6">✨ Create Account</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <Input icon={User} type="text" name="name" 
          placeholder="اسمك بالكامل" 
          value={form.name} onChange={handleChange} />
            
          {/* Email */}
          <Input
          icon={Mail}
          type="email"
          name="email"
          placeholder="الاميل"
          value={form.email}
          onChange={handleChange}
          />
          {/* Password */}
          
          <Input
          icon={Lock}
          type="password"
          name="password"
          placeholder="الرقم السري"
          value={form.password}
          onChange={handleChange}
          />
          {/* Student Phone number */}
          <Input
          icon={PhoneCall}
          type="tel"
          name="studentPhone"
          placeholder="رقم هاتف الطالب"
              value={form.studentPhone}
              onChange={handleChange}
              className="w-full pl-10 pr-3 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />
          {/* Parent Phone number */}
          <Input
          icon={PhoneCall}
          type="tel"
          name="parentPhone"
          placeholder="رقم هاتف والده/امه"
              value={form.parentPhone}
              onChange={handleChange}
              className="w-full pl-10 pr-3 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />
          
          {/* level */}
          <Select
          name="level"
          options={options}
          value={form.level}
          onChange={handleChange}
          placeholder="السنه الدراسيه"
          />
          {/* الشعبه */}
          <Select
          name="department"
          options={optionsDepartment}
          value={form.department}
          onChange={handleChange}
          placeholder="الشعبه"
          />
          {/* gender */}
          <Select
          name="gender"
          options={optionsGender}
          value={form.gender}
          onChange={handleChange}
          placeholder="النوع"
          />
          <button
            type="submit"
            className="w-full py-2 rounded-lg font-semibold text-white bg-indigo-700 hover:bg-indigo-800 transition"
          >
            Register 🚀
          </button>
          <div className="flex justify-between">
            <p className="text-white">Do you have an account?</p>
            <p onClick={() => router.push("/login")} className="text-white border-b-2 border-white hover:text-gray-300 transition cursor-pointer">Login</p>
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
