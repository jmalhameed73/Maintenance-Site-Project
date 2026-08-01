import {
  Zap, Power, ShieldCheck, Cog, FileText, Siren, Wrench, Gauge,
  Settings, Activity, HardHat, Clock, BadgeCheck, Truck, Phone,
  Mail, MapPin, MessageCircle, ArrowLeft, Search, Menu, X,
  ChevronLeft, ChevronRight, Plus, Pencil, Trash2, Eye, Send,
  Building2, AlertCircle, CheckCircle2, Sparkles, Linkedin,
  Facebook, Twitter, Star, Quote, Calendar, User, Tag, Filter,
  ChevronDown, ExternalLink, PhoneCall, ShieldAlert, Factory,
  Boxes, ClipboardCheck, ThumbsUp, Users, Award, TrendingUp,
  type LucideIcon,
} from 'lucide-react';

const map: Record<string, LucideIcon> = {
  Zap, Power, ShieldCheck, Cog, FileText, Siren, Wrench, Gauge,
  Settings, Activity, HardHat, Clock, BadgeCheck, Truck, Phone,
  Mail, MapPin, MessageCircle, ArrowLeft, Search, Menu, X,
  ChevronLeft, ChevronRight, Plus, Pencil, Trash2, Eye, Send,
  Building2, AlertCircle, CheckCircle2, Sparkles, Linkedin,
  Facebook, Twitter, Star, Quote, Calendar, User, Tag, Filter,
  ChevronDown, ExternalLink, PhoneCall, ShieldAlert, Factory,
  Boxes, ClipboardCheck, ThumbsUp, Users, Award, TrendingUp,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = map[name] ?? Wrench;
  return <C className={className} />;
}
