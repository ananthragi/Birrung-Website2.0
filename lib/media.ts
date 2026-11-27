import type { StaticImageData } from "next/image";
import chapel from "@/images/net-chapel.webp";
import cinema from "@/images/cinema.webp";
import coffee from "@/images/coffee.webp";
import education from "@/images/education-home-card.webp";
import gym from "@/images/gym.webp";
import healthcareHome from "@/images/healthcare-home-card.webp";
import logo from "@/images/logo.webp";
import office from "@/images/office.webp";
import restaurant from "@/images/restaurant.webp";
import retail from "@/images/retail.webp";
import worship from "@/images/worship-lobby-welcome.webp";

export { logo };

export const screens: { name: string; playing: string; online: boolean; href: string; slug: string }[] = [
  { name: "Lobby", playing: "Menu", online: true, href: "/solution/hospitality", slug: "hospitality" },
  { name: "Cafe", playing: "Lunch", online: true, href: "/solution/hospitality", slug: "hospitality" },
  { name: "Shop floor", playing: "Offer", online: true, href: "/solution/retail", slug: "retail" },
  { name: "Ward 2", playing: "No signal", online: false, href: "/solution/healthcare", slug: "healthcare" },
  { name: "Gym", playing: "Classes", online: true, href: "/solution/gyms", slug: "gyms" },
  { name: "Campus", playing: "Notice", online: true, href: "/solution/education", slug: "education" },
  { name: "Office", playing: "Town hall", online: true, href: "/solution/corporate", slug: "corporate" },
  { name: "Chapel", playing: "Service", online: true, href: "/solution/worship", slug: "worship" },
];

export const venues: {
  slug: string;
  className: string;
  image: StaticImageData;
  title: string;
  text: string;
  alt: string;
  href: string;
}[] = [
  {
    slug: "retail",
    className: "v-retail",
    image: retail,
    title: "Retail",
    text: "Influence purchase decisions at the point of sale",
    alt: "Sportswear shop floor with clothing racks and a mannequin",
    href: "/solution/retail",
  },
  {
    slug: "hospitality",
    className: "v-restaurants",
    image: restaurant,
    title: "Hospitality",
    text: "Digital menu management, made easy",
    alt: "Restaurant dining room with tables set in white linen and glassware",
    href: "/solution/hospitality",
  },
  {
    slug: "corporate",
    className: "v-corporate",
    image: office,
    title: "Corporate offices",
    text: "Reach decision-makers in professional environments",
    alt: "Bright open office with desks along a wall of windows",
    href: "/solution/corporate",
  },
  {
    slug: "healthcare",
    className: "v-health",
    image: healthcareHome,
    title: "Healthcare and hospitals",
    text: "Engage patients and visitors with care",
    alt: "Clinic entrance with a digital welcome screen visible in the lobby",
    href: "/solution/healthcare",
  },
  {
    slug: "education",
    className: "v-edu",
    image: education,
    title: "Education",
    text: "Smarter Screens for Smarter Campuses",
    alt: "University campus courtyard with a digital info screen visible in the atrium",
    href: "/solution/education",
  },
  {
    slug: "gyms",
    className: "v-gym",
    image: gym,
    title: "Gyms and fitness",
    text: "Motivate members and display class schedules",
    alt: "Evening gym floor with benches and training stations",
    href: "/solution/gyms",
  },
  {
    slug: "worship",
    className: "v-worship",
    image: worship,
    title: "Places of worship",
    text: "Welcome, Inform and Inspire everyone who walks through your doors",
    alt: "Church foyer with digital welcome and event signage",
    href: "/solution/worship",
  },
];

export const hero = {
  coffee,
  restaurant,
  office,
  worship,
  retail,
  health: healthcareHome,
  gym,
  education,
  chapel,
  cinema,
};
