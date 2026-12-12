import {
  BookOpen, Briefcase, BriefcaseBusiness, Building2, Bus, Clapperboard, Compass, Dumbbell,
  Flower2, Gamepad2, GraduationCap, Hammer, HeartHandshake, Hospital, House, Landmark, Layers,
  Leaf, MapPin, Navigation, PartyPopper, Puzzle, Route, Ruler, School, ShieldCheck, ShoppingBag, Sparkles,
  Sun, TramFront, Train, Trees, Users, Waves,
} from 'lucide-react'

const icons = {
  BookOpen, Briefcase, BriefcaseBusiness, Building2, Bus, Clapperboard, Compass, Dumbbell,
  Flower2, Gamepad2, GraduationCap, Hammer, HeartHandshake, Hospital, House, Landmark, Layers,
  Leaf, MapPin, Navigation, PartyPopper, Puzzle, Route, Ruler, School, ShieldCheck, ShoppingBag, Sparkles,
  Sun, TramFront, Train, Trees, Users, Waves,
}

/** Renders a lucide icon from a string name stored in data files. */
export default function Icon({ name, ...props }) {
  const Cmp = icons[name] || Sparkles
  return <Cmp aria-hidden="true" {...props} />
}
