import { HardHat, ShieldCheck, Wrench, RefreshCw, PhoneCall, ClipboardCheck, type LucideIcon } from "lucide-react";

export type Service = {
  icon: LucideIcon;
  title: string;
  desc: string;
  points: string[];
};

export const services: Service[] = [
  {
    icon: HardHat,
    title: "Installation",
    desc: "End-to-end installation from site survey to handover, using our own trained technicians rather than subcontracted labour.",
    points: ["Structural & power supply survey", "Custom engineering plan", "On-site assembly & testing", "Feature walkthrough on handover"],
  },
  {
    icon: ShieldCheck,
    title: "Annual Maintenance Contract",
    desc: "Scheduled preventive visits that catch wear before it becomes a breakdown, with priority response for existing AMC clients.",
    points: ["Quarterly or monthly visit schedules", "Safety system verification", "Genuine replacement parts", "Priority breakdown response"],
  },
  {
    icon: Wrench,
    title: "Repair",
    desc: "Diagnostic and repair service for all elevator makes — not limited to units we originally installed.",
    points: ["All-make diagnostic service", "Transparent repair quotations", "Control board & drive repair", "Door mechanism servicing"],
  },
  {
    icon: RefreshCw,
    title: "Modernisation",
    desc: "Upgrading ageing elevator systems — controller, drive, cabin, and safety systems — to current standards without a full replacement.",
    points: ["Controller & drive upgrades", "Cabin interior refit", "Safety system compliance upgrade", "Energy-efficiency improvements"],
  },
  {
    icon: PhoneCall,
    title: "Emergency Support",
    desc: "A direct line to a local technician for any in-cabin emergency or unexpected breakdown, day or night.",
    points: ["24/7 emergency phone line", "Local technician dispatch", "In-cabin GSM/rescue protocols", "Rapid on-site response"],
  },
  {
    icon: ClipboardCheck,
    title: "Preventive Maintenance",
    desc: "Structured inspection routines designed to extend the working life of every mechanical and electrical component.",
    points: ["Lubrication & wear checks", "Brake lining inspection", "Control calibration checks", "Documented service history"],
  },
];
