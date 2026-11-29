import { Github, Linkedin, LucideIcon, Mail, Phone } from "lucide-react";

export interface SocialLinks {
    name: string;
    value: string;
    href: string;
    icon: LucideIcon;
    bgColor?: string;
    textColor?: string;
}

export const socialLinks: SocialLinks[] = [
  {
    name: 'E-mail',
    value: 'alexandreedgar77@gmail.com',
    href: 'mailto:alexandreedgar77@gmail.com',
    icon: Mail,
    bgColor: 'bg-[#FFC567]'
  },
  {
    name: 'LinkedIn',
    value: 'edgar-alexandre-0aab0539b',
    href: 'https://linkedin.com/in/edgar-alexandre-0aab0539b',
    icon: Linkedin,
    bgColor: 'bg-[#058CD7]',
    textColor: 'text-white'
  },
  {
    name: 'GitHub',
    value: '@edgar-alexandre',
    href: 'https://github.com/edgar-alexandre',
    icon: Github,
    bgColor: 'bg-[#FB7DA8]'
  },
  {
    name: 'Telefone',
    value: '+244 975 696 347',
    href: 'tel:+244975696347',
    icon: Phone,
    bgColor: 'bg-[#00995E]',
    textColor: 'text-white'
  }
];
