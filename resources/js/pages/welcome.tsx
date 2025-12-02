import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, Award, BarChart3, Calendar, Clock, FileText, MapPin, Shield, Star, Users } from 'lucide-react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="11th Division Research Congress">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
                {/* Enhanced Header Navigation */}
                <header className="sticky top-0 z-50 border-b bg-white/90 shadow-sm backdrop-blur-md">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-3">
                                <img src="/images/logos/Deped.png" alt="DepEd Logo" className="h-10 w-auto" />
                                <img src="/images/logos/eulap.png" alt="eulap Logo" className="h-10 w-auto" />
                            </div>
                            <div className="hidden sm:block">
                                <h1 className="text-lg font-bold text-gray-900">11th Division Research Congress</h1>
                                <p className="text-xs text-gray-600">Tabulation & Scoring System</p>
                            </div>
                        </div>

                        <nav className="flex items-center gap-4">
                            {auth.user ? (
                                <Link href={route('dashboard')}>
                                    <Button variant="outline" size="sm" className="border-blue-200 hover:bg-blue-50">
                                        <Award className="mr-2 h-4 w-4" />
                                        Dashboard
                                    </Button>
                                </Link>
                            ) : (
                                <Link href={route('login')}>
                                    <Button
                                        size="sm"
                                        className="bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg hover:from-blue-700 hover:to-indigo-700"
                                    >
                                        Sign In
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </Link>
                            )}
                        </nav>
                    </div>
                </header>

                {/* Enhanced Hero Section */}
                <section className="relative overflow-hidden py-20">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-indigo-600/5"></div>
                    <div className="relative mx-auto max-w-7xl px-4">
                        <div className="grid items-center gap-12 lg:grid-cols-2">
                            {/* Left Content */}
                            <div className="space-y-8">
                                <div className="space-y-4">
                                    <Badge variant="secondary" className="w-fit border-blue-200 bg-blue-100 text-blue-800">
                                        <Calendar className="mr-1 h-3 w-3" />
                                        March 2025
                                    </Badge>
                                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 lg:text-6xl">11th DIVISION RESEARCH CONGRESS</h1>
                                    <p className="text-xl leading-relaxed text-gray-600">
                                        Advancing Educational Research and Innovation in the Division
                                    </p>
                                </div>

                                <div className="space-y-6">
                                    <p className="leading-relaxed text-gray-600">
                                        Join us for the premier research congress showcasing innovative educational practices, research findings, and
                                        collaborative initiatives across our division. Experience cutting-edge research presentations and contribute
                                        to the future of education.
                                    </p>

                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div className="flex items-center gap-3 rounded-lg bg-white/60 p-3 backdrop-blur-sm">
                                            <MapPin className="h-5 w-5 text-blue-600" />
                                            <span className="text-sm font-medium text-gray-700">Division Conference Center</span>
                                        </div>
                                        <div className="flex items-center gap-3 rounded-lg bg-white/60 p-3 backdrop-blur-sm">
                                            <Clock className="h-5 w-5 text-blue-600" />
                                            <span className="text-sm font-medium text-gray-700">8:00 AM - 5:00 PM</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-4 sm:flex-row">
                                    {!auth.user && (
                                        <Link href={route('login')}>
                                            <Button
                                                size="lg"
                                                className="bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg hover:from-blue-700 hover:to-indigo-700"
                                            >
                                                Access System
                                                <ArrowRight className="ml-2 h-5 w-5" />
                                            </Button>
                                        </Link>
                                    )}
                                    <Button variant="outline" size="lg" className="border-blue-200 hover:bg-blue-50">
                                        View Schedule
                                    </Button>
                                </div>

                                {/* Stats */}
                                <div className="grid grid-cols-3 gap-4 pt-4">
                                    <div className="rounded-lg bg-white/60 p-4 text-center backdrop-blur-sm">
                                        <div className="text-2xl font-bold text-blue-600">50+</div>
                                        <div className="text-xs text-gray-600">Presentations</div>
                                    </div>
                                    <div className="rounded-lg bg-white/60 p-4 text-center backdrop-blur-sm">
                                        <div className="text-2xl font-bold text-green-600">20+</div>
                                        <div className="text-xs text-gray-600">Judges</div>
                                    </div>
                                    <div className="rounded-lg bg-white/60 p-4 text-center backdrop-blur-sm">
                                        <div className="text-2xl font-bold text-purple-600">5</div>
                                        <div className="text-xs text-gray-600">Themes</div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Content - Enhanced Logos */}
                            <div className="relative">
                                <div className="rounded-2xl border border-white/20 bg-white/90 p-8 shadow-2xl backdrop-blur-md">
                                    <div className="space-y-8">
                                        {/* DepEd Logo */}
                                        <div className="text-center">
                                            <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-blue-50">
                                                <img src="/images/logos/Deped.png" alt="DepEd Logo" className="h-20 w-20" />
                                            </div>
                                            <h3 className="text-lg font-semibold text-gray-900">Department of Education</h3>
                                            <p className="text-sm text-gray-600">Republic of the Philippines</p>
                                        </div>

                                        {/* eulap Logo */}
                                        <div className="text-center">
                                            <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center">
                                                <img src="/images/logos/eulap.png" alt="eulap Logo" className="min-w-[150px]" />
                                            </div>
                                            <h3 className="text-lg font-semibold text-gray-900">eulap Digital Corporation</h3>
                                            <p className="text-sm text-gray-600">Bridging Digital Transformation Since 2011</p>
                                            <p className="mt-1 text-xs text-gray-500">Trusted by 500+ companies nationwide</p>
                                        </div>

                                        {/* Partnership Badge */}
                                        <div className="rounded-lg border border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 p-4 text-center">
                                            <Star className="mx-auto mb-2 h-6 w-6 text-blue-600" />
                                            <p className="text-sm font-medium text-gray-700">Official Partnership</p>
                                            <p className="text-xs text-gray-600">Advancing Education Through Technology</p>
                                            <p className="mt-1 text-xs text-gray-500">ISO Standards Compliant Solutions</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Enhanced Features Section */}
                <section className="bg-white/50 py-20">
                    <div className="mx-auto max-w-7xl px-4">
                        <div className="mb-16 text-center">
                            <Badge variant="secondary" className="mb-4 bg-blue-100 text-blue-800">
                                System Features
                            </Badge>
                            <h2 className="mb-4 text-3xl font-bold text-gray-900">Comprehensive Research Congress Management</h2>
                            <p className="mx-auto max-w-2xl text-gray-600">
                                Advanced tools and features designed specifically for managing research congress events, from participant registration
                                to final results generation.
                            </p>
                        </div>

                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            <Card className="border-0 bg-white/80 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl">
                                <CardHeader>
                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                                        <Users className="h-6 w-6 text-blue-600" />
                                    </div>
                                    <CardTitle className="text-lg">Participant Management</CardTitle>
                                    <CardDescription className="text-sm">
                                        Register and manage research presenters, judges, and participants with comprehensive profiles and role
                                        assignments.
                                    </CardDescription>
                                </CardHeader>
                            </Card>

                            <Card className="border-0 bg-white/80 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl">
                                <CardHeader>
                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                                        <Award className="h-6 w-6 text-green-600" />
                                    </div>
                                    <CardTitle className="text-lg">Judging & Scoring</CardTitle>
                                    <CardDescription className="text-sm">
                                        Comprehensive scoring system with multiple criteria, real-time results, and automated calculations for fair
                                        evaluation.
                                    </CardDescription>
                                </CardHeader>
                            </Card>

                            <Card className="border-0 bg-white/80 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl">
                                <CardHeader>
                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100">
                                        <BarChart3 className="h-6 w-6 text-purple-600" />
                                    </div>
                                    <CardTitle className="text-lg">Results & Analytics</CardTitle>
                                    <CardDescription className="text-sm">
                                        Generate detailed reports, rankings, and analytics with exportable PDFs and comprehensive data visualization.
                                    </CardDescription>
                                </CardHeader>
                            </Card>

                            <Card className="border-0 bg-white/80 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl">
                                <CardHeader>
                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100">
                                        <FileText className="h-6 w-6 text-orange-600" />
                                    </div>
                                    <CardTitle className="text-lg">Research Categories</CardTitle>
                                    <CardDescription className="text-sm">
                                        Organize presentations by research themes and categories with flexible classification and filtering options.
                                    </CardDescription>
                                </CardHeader>
                            </Card>

                            <Card className="border-0 bg-white/80 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl">
                                <CardHeader>
                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-red-100">
                                        <Shield className="h-6 w-6 text-red-600" />
                                    </div>
                                    <CardTitle className="text-lg">Secure Access</CardTitle>
                                    <CardDescription className="text-sm">
                                        Role-based access control with secure authentication for administrators, judges, and participants.
                                    </CardDescription>
                                </CardHeader>
                            </Card>

                            <Card className="border-0 bg-white/80 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl">
                                <CardHeader>
                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100">
                                        <Calendar className="h-6 w-6 text-indigo-600" />
                                    </div>
                                    <CardTitle className="text-lg">Event Management</CardTitle>
                                    <CardDescription className="text-sm">
                                        Schedule and manage research congress events with real-time updates and comprehensive activity tracking.
                                    </CardDescription>
                                </CardHeader>
                            </Card>
                        </div>
                    </div>
                </section>

                {/* Enhanced Footer */}
                <footer className="border-t bg-white/90 py-12 backdrop-blur-md">
                    <div className="mx-auto max-w-7xl px-4">
                        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                            <div className="text-center md:text-left">
                                <div className="mb-4 flex items-center justify-center gap-3 md:justify-start">
                                    <img src="/images/logos/Deped.png" alt="DepEd Logo" className="h-8 w-auto" />
                                    <img src="/images/logos/eulap.png" alt="eulap Logo" className="h-8 w-auto" />
                                </div>
                                <p className="text-sm text-gray-600">© 2025 11th Division Research Congress. All rights reserved.</p>
                                <p className="mt-1 text-xs text-gray-500">Department of Education • eulap Digital Corporation Partnership</p>
                                <p className="mt-1 text-xs text-gray-400">Powered by eulap's 13+ Years of Digital Transformation Expertise</p>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="flex items-center gap-2">
                                    <div className="h-2 w-2 rounded-full bg-blue-600"></div>
                                    <span className="text-xs text-gray-600">Admin Access</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="h-2 w-2 rounded-full bg-green-600"></div>
                                    <span className="text-xs text-gray-600">Judge Access</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="h-2 w-2 rounded-full bg-purple-600"></div>
                                    <span className="text-xs text-gray-600">Guest Access</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
