import { Button } from '@/components/ui/button';
import { type BreadcrumbItem } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';
import { ArrowLeft, LogOut, Menu, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';

interface GuestLayoutProps {
    children: ReactNode;
    breadcrumbs?: BreadcrumbItem[];
    title?: string;
    description?: string;
    showBackButton?: boolean;
    backUrl?: string;
    showMobileMenu?: boolean;
}

export default function GuestLayout({
    children,
    breadcrumbs = [],
    title,
    description,
    showBackButton = true,
    backUrl = '/guest',
    showMobileMenu = false,
}: GuestLayoutProps) {
    const { auth } = usePage().props;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    const handleLogout = () => {
        router.post('/logout');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
            {/* Mobile Header */}
            <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-sm lg:hidden">
                <div className="flex items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-3">
                        {showBackButton && (
                            <Button variant="ghost" size="sm" asChild className="p-2">
                                <Link href={backUrl}>
                                    <ArrowLeft className="h-4 w-4" />
                                </Link>
                            </Button>
                        )}
                        <div>
                            <h1 className="text-lg font-semibold text-gray-900">{title || 'Guest Dashboard'}</h1>
                            {description && <p className="text-xs text-gray-600">{description}</p>}
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" onClick={handleLogout} className="p-2">
                            <LogOut className="h-4 w-4" />
                        </Button>
                        {showMobileMenu && (
                            <Button variant="ghost" size="sm" onClick={toggleMobileMenu} className="p-2">
                                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                            </Button>
                        )}
                    </div>
                </div>

                {/* Mobile Menu */}
                {showMobileMenu && mobileMenuOpen && (
                    <div className="border-t border-gray-200 bg-white">
                        <div className="space-y-2 px-4 py-3">
                            <Button variant="ghost" className="w-full justify-start" asChild>
                                <Link href="/guest">Dashboard</Link>
                            </Button>
                            <Button variant="ghost" className="w-full justify-start" asChild>
                                <Link href="/guest/oral-results">Oral Results</Link>
                            </Button>
                            <Button variant="ghost" className="w-full justify-start" asChild>
                                <Link href="/guest/poster-results">Poster Results</Link>
                            </Button>
                            <Button variant="ghost" className="w-full justify-start" asChild>
                                <Link href="/guest/overall-rankings">Overall Rankings</Link>
                            </Button>
                            <Button variant="ghost" className="w-full justify-start" asChild>
                                <Link href="/guest/theme-results">Theme Results</Link>
                            </Button>
                            <Button variant="ghost" className="w-full justify-start" asChild>
                                <Link href="/guest/winners">Winners</Link>
                            </Button>
                        </div>
                    </div>
                )}
            </header>

            {/* Desktop Header */}
            <header className="hidden border-b border-gray-200 bg-white/95 backdrop-blur-sm lg:block">
                <div className="mx-auto max-w-7xl px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-6">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">{title || 'Guest Dashboard'}</h1>
                                {description && <p className="text-gray-600">{description}</p>}
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <Button variant="ghost" onClick={handleLogout}>
                                <LogOut className="mr-2 h-4 w-4" />
                                Logout
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Breadcrumbs */}
            {breadcrumbs.length > 0 && (
                <div className="border-b border-gray-200 bg-gray-50/50">
                    <div className="mx-auto max-w-7xl px-4 py-2 lg:px-6">
                        <nav className="flex items-center space-x-2 text-sm">
                            {breadcrumbs.map((breadcrumb, index) => (
                                <div key={breadcrumb.href} className="flex items-center">
                                    {index > 0 && <span className="mx-2 text-gray-400">/</span>}
                                    <Link
                                        href={breadcrumb.href}
                                        className={`transition-colors hover:text-blue-600 ${
                                            index === breadcrumbs.length - 1 ? 'font-medium text-gray-900' : 'text-gray-600'
                                        }`}
                                    >
                                        {breadcrumb.title}
                                    </Link>
                                </div>
                            ))}
                        </nav>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main className="mx-auto max-w-7xl px-4 py-6 lg:px-6">
                <div className="space-y-6">{children}</div>
            </main>

            {/* Mobile Bottom Navigation */}
            <div className="fixed right-0 bottom-0 left-0 z-40 border-t border-gray-200 bg-white lg:hidden">
                <div className="flex items-center justify-around py-2">
                    <Button variant="ghost" size="sm" asChild className="flex flex-col items-center gap-1 p-2">
                        <Link href="/guest">
                            <div className="h-5 w-5 rounded-full bg-blue-500"></div>
                            <span className="text-xs">Dashboard</span>
                        </Link>
                    </Button>
                    <Button variant="ghost" size="sm" asChild className="flex flex-col items-center gap-1 p-2">
                        <Link href="/guest/oral-results">
                            <div className="h-5 w-5 rounded-full bg-green-500"></div>
                            <span className="text-xs">Oral</span>
                        </Link>
                    </Button>
                    <Button variant="ghost" size="sm" asChild className="flex flex-col items-center gap-1 p-2">
                        <Link href="/guest/poster-results">
                            <div className="h-5 w-5 rounded-full bg-purple-500"></div>
                            <span className="text-xs">Poster</span>
                        </Link>
                    </Button>
                    <Button variant="ghost" size="sm" asChild className="flex flex-col items-center gap-1 p-2">
                        <Link href="/guest/overall-rankings">
                            <div className="h-5 w-5 rounded-full bg-yellow-500"></div>
                            <span className="text-xs">Rankings</span>
                        </Link>
                    </Button>
                </div>
            </div>

            {/* Bottom padding for mobile to account for bottom navigation */}
            <div className="h-20 lg:hidden"></div>
        </div>
    );
}
