'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { 
  Home, 
  Users, 
  School, 
  HandHeart, 
  MessageSquare, 
  Settings, 
  LogOut,
  Menu,
  Bell,
  Search
} from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
  params: { role: string };
}

const navigation = {
  STUDENT: [
    { name: 'Dashboard', href: '/dashboard/student', icon: Home },
    { name: 'My Profile', href: '/dashboard/student/profile', icon: Users },
    { name: 'Applications', href: '/dashboard/student/applications', icon: School },
    { name: 'Sponsorships', href: '/dashboard/student/sponsorships', icon: HandHeart },
    { name: 'Messages', href: '/dashboard/student/messages', icon: MessageSquare },
    { name: 'Settings', href: '/dashboard/student/settings', icon: Settings },
  ],
  SCHOOL: [
    { name: 'Dashboard', href: '/dashboard/school', icon: Home },
    { name: 'Students', href: '/dashboard/school/students', icon: Users },
    { name: 'Applications', href: '/dashboard/school/applications', icon: School },
    { name: 'Sponsorships', href: '/dashboard/school/sponsorships', icon: HandHeart },
    { name: 'Messages', href: '/dashboard/school/messages', icon: MessageSquare },
    { name: 'Settings', href: '/dashboard/school/settings', icon: Settings },
  ],
  SPONSOR: [
    { name: 'Dashboard', href: '/dashboard/sponsor', icon: Home },
    { name: 'Browse Students', href: '/dashboard/sponsor/students', icon: Users },
    { name: 'My Sponsorships', href: '/dashboard/sponsor/sponsorships', icon: HandHeart },
    { name: 'Messages', href: '/dashboard/sponsor/messages', icon: MessageSquare },
    { name: 'Settings', href: '/dashboard/sponsor/settings', icon: Settings },
  ],
  PARENT: [
    { name: 'Dashboard', href: '/dashboard/parent', icon: Home },
    { name: 'My Children', href: '/dashboard/parent/children', icon: Users },
    { name: 'Progress', href: '/dashboard/parent/progress', icon: School },
    { name: 'Messages', href: '/dashboard/parent/messages', icon: MessageSquare },
    { name: 'Settings', href: '/dashboard/parent/settings', icon: Settings },
  ],
  ADMIN: [
    { name: 'Dashboard', href: '/dashboard/admin', icon: Home },
    { name: 'Users', href: '/dashboard/admin/users', icon: Users },
    { name: 'Schools', href: '/dashboard/admin/schools', icon: School },
    { name: 'Sponsorships', href: '/dashboard/admin/sponsorships', icon: HandHeart },
    { name: 'Reports', href: '/dashboard/admin/reports', icon: Search },
    { name: 'Settings', href: '/dashboard/admin/settings', icon: Settings },
  ],
};

export default function DashboardLayout({ children, params }: DashboardLayoutProps) {
  const [user, setUser] = useState<any>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (!userData || !token) {
      router.push('/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);

    // Verify user role matches the route
    if (parsedUser.role !== params.role.toUpperCase()) {
      const correctPath = `/dashboard/${parsedUser.role.toLowerCase()}`;
      router.push(correctPath);
    }
  }, [params.role, router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  const getRoleColor = (role: string) => {
    const colors = {
      STUDENT: 'bg-blue-100 text-blue-800',
      SCHOOL: 'bg-green-100 text-green-800',
      SPONSOR: 'bg-purple-100 text-purple-800',
      PARENT: 'bg-orange-100 text-orange-800',
      ADMIN: 'bg-red-100 text-red-800',
    };
    return colors[role as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getNavigationItems = () => {
    return navigation[params.role.toUpperCase() as keyof typeof navigation] || [];
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  const Sidebar = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={`flex flex-col h-full ${mobile ? 'lg:hidden' : 'hidden lg:flex'}`}>
      <div className="flex items-center justify-between h-16 px-4 border-b">
        <div className="flex items-center">
          <h1 className="text-xl font-bold text-indigo-600">EduSponsor</h1>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-y-auto">
        <nav className="flex-1 px-2 py-4 space-y-1">
          {getNavigationItems().map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="group flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            >
              <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
              {item.name}
            </Link>
          ))}
        </nav>
      </div>

      <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
        <div className="flex items-center">
          <Avatar className="h-8 w-8">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback>{user.name?.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-700">{user.name}</p>
            <Badge className={`text-xs ${getRoleColor(user.role)}`}>
              {user.role}
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar */}
      <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
        <SheetContent side="left" className="w-64 p-0">
          <Sidebar mobile />
        </SheetContent>
      </Sheet>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col lg:bg-white lg:border-r">
        <Sidebar />
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top navigation */}
        <header className="bg-white border-b border-gray-200">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="lg:hidden">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
              </Sheet>
              <div className="ml-4 lg:ml-0">
                <h1 className="text-lg font-semibold text-gray-900">Dashboard</h1>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback>{user.name?.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1 leading-none">
                      <p className="font-medium">{user.name}</p>
                      <p className="w-[200px] truncate text-sm text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href={`/dashboard/${params.role.toLowerCase()}/profile`}>
                      <Users className="mr-2 h-4 w-4" />
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href={`/dashboard/${params.role.toLowerCase()}/settings`}>
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}