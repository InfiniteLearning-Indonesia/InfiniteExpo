import { Activity, Brain, Cpu, Gamepad2, Monitor, Shield, Smartphone } from "lucide-react";
import type { ProjectCategory } from "@/lib/api/project.api";

export const programs = [
  { id: "web", name: "Web Development", description: "Situs dan aplikasi yang dibangun untuk dipakai sehari-hari.", icon: Monitor, color: "text-blue-500", categories: ["web_dev", "merge_web_ai", "merge_web_mobile", "merge_collab"] },
  { id: "mobile", name: "Mobile Development", description: "Aplikasi yang menemani aktivitas pengguna di ponsel.", icon: Smartphone, color: "text-green-500", categories: ["mobile_dev", "merge_web_mobile", "merge_collab", "merge_mobile_ai"] },
  { id: "ai", name: "AI Development", description: "Pembelajaran mesin, visi komputer, dan otomasi.", icon: Brain, color: "text-purple-500", categories: ["ai_dev", "merge_web_ai", "merge_collab", "merge_mobile_ai"] },
  { id: "game", name: "Game Development", description: "Dunia interaktif yang dirancang, dibangun, dan dimainkan.", icon: Gamepad2, color: "text-red-500", categories: ["game_dev"] },
  { id: "aai", name: "Advance AI", description: "Proyek kecerdasan buatan dari IBM Academy.", icon: Cpu, color: "text-indigo-500", categories: ["ibm_aai"] },
  { id: "hcrh", name: "Hybrid Cloud & Red Hat", description: "Infrastruktur dan layanan komputasi dari IBM Academy.", icon: Activity, color: "text-rose-500", categories: ["hcrh"] },
  { id: "cns", name: "Computer & Network Security", description: "Proyek yang berfokus pada keamanan sistem dan jaringan.", icon: Shield, color: "text-amber-500", categories: ["comp_net_sec"] },
] satisfies { id: string; name: string; description: string; icon: typeof Monitor; color: string; categories: ProjectCategory[] }[];
