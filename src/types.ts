import { ReactNode } from "react";

export interface RTData {
  id: number;
  name: string;
  code: string;
}

export interface AdminData {
  id: number;
  name: string;
  rt: string;
  email: string;
  phone: string;
  joined: string;
}

export interface ResidentData {
  id: string;
  name: string;
  status: string;
  joinedDate: string;
  email: string;
  phone: string;
}

export interface SidebarLinkProps {
  key?: string | number;
  icon: ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

export interface StatCardProps {
  icon: ReactNode;
  title: string;
  value: string;
  sub: string;
  color: 'purple' | 'blue' | 'green' | 'pink';
}
