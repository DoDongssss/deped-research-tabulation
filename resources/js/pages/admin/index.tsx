import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import AdminLayout from '@/layouts/app/admin-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { AlertCircle, Award, BarChart3, CheckCircle, Clock, FileText, Plus, Star, TrendingUp, Users } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/admin',
    },
];

interface AuthUser {
    id: number;
    name: string;
    email: string;
    municipality: string;
    roles: string[];
    is_admin: boolean;
    is_judge: boolean;
    is_guest: boolean;
}

interface PageProps {
    auth: {
        user: AuthUser | null;
    };
    stats?: {
        total_themes: number;
        total_judges: number;
        total_presentations: number;
        completed_scoring: number;
    };
    [key: string]: any;
}

export default function AdminDashboard() {
    const { auth, stats } = usePage<PageProps>().props;
    const user = auth.user;

    // Default stats if not provided
    const defaultStats = {
        total_themes: 0,
        total_judges: 0,
        total_presentations: 0,
        completed_scoring: 0,
    };

    const currentStats = stats || defaultStats;
    const completionRate =
        currentStats.total_presentations > 0 ? Math.round((currentStats.completed_scoring / currentStats.total_presentations) * 100) : 0;

    return (
        <AdminLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Administrator</h1>
                        <p className="text-muted-foreground">Manage themes, judges, and view tabulation results</p>
                        <div className="mt-2 flex items-center gap-2">
                            <div className="flex items-center gap-1 rounded-full border border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 px-2 py-1">
                                <Star className="h-3 w-3 text-blue-600" />
                                <span className="text-xs font-medium text-gray-700">Official Partnership</span>
                            </div>
                            <span className="text-xs text-gray-500">• eulap Digital Corporation</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <img src="/images/logos/Deped.png" alt="DepEd Logo" className="h-8 w-auto" />
                        <img src="/images/logos/eulap.png" alt="eulap Logo" className="h-8 w-auto" />
                    </div>
                </div>

                {/* Enhanced Stats Overview */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Themes</CardTitle>
                            <FileText className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{currentStats.total_themes}</div>
                            <p className="text-xs text-muted-foreground">Active research themes</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Judges</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{currentStats.total_judges}</div>
                            <p className="text-xs text-muted-foreground">Assigned judges</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Presentations</CardTitle>
                            <FileText className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{currentStats.total_presentations}</div>
                            <p className="text-xs text-muted-foreground">Total presentations</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Completed</CardTitle>
                            <Award className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{currentStats.completed_scoring}</div>
                            <p className="text-xs text-muted-foreground">Scored presentations</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Progress Overview */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5" />
                            Scoring Progress
                        </CardTitle>
                        <CardDescription>Overall completion rate of the research congress</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Completion Rate</span>
                                <span className="text-sm font-bold text-blue-600">{completionRate}%</span>
                            </div>
                            <Progress value={completionRate} className="h-3" />
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-green-600" />
                                    <span>Completed: {currentStats.completed_scoring}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4 text-orange-600" />
                                    <span>Pending: {currentStats.total_presentations - currentStats.completed_scoring}</span>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Actions & System Status */}
                <div className="grid gap-6 md:grid-cols-2">
                    {/* Quick Actions */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Award className="h-5 w-5" />
                                Quick Actions
                            </CardTitle>
                            <CardDescription>Common administrative tasks</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-3">
                                <Button asChild variant="outline" className="justify-start">
                                    <a href="/admin/contestants">
                                        <Plus className="mr-2 h-4 w-4" />
                                        Add New Presentation
                                    </a>
                                </Button>
                                <Button asChild variant="outline" className="justify-start">
                                    <a href="/admin/themes">
                                        <FileText className="mr-2 h-4 w-4" />
                                        Manage Themes
                                    </a>
                                </Button>
                                <Button asChild variant="outline" className="justify-start">
                                    <a href="/admin/judges">
                                        <Users className="mr-2 h-4 w-4" />
                                        Manage Judges
                                    </a>
                                </Button>
                                <Button asChild variant="outline" className="justify-start">
                                    <a href="/admin/results">
                                        <BarChart3 className="mr-2 h-4 w-4" />
                                        View Results
                                    </a>
                                </Button>
                                <Button asChild variant="outline" className="justify-start">
                                    <a href="/admin/judge-scores">
                                        <FileText className="mr-2 h-4 w-4" />
                                        Judge Scores
                                    </a>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* System Status */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <AlertCircle className="h-5 w-5" />
                                System Status
                            </CardTitle>
                            <CardDescription>Current system health and status</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm">Database Connection</span>
                                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                                        <CheckCircle className="mr-1 h-3 w-3" />
                                        Online
                                    </Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm">PDF Generation</span>
                                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                                        <CheckCircle className="mr-1 h-3 w-3" />
                                        Available
                                    </Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm">Auto Calculation</span>
                                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                                        <CheckCircle className="mr-1 h-3 w-3" />
                                        Active
                                    </Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm">Data Backup</span>
                                    <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                                        <Clock className="mr-1 h-3 w-3" />
                                        Daily
                                    </Badge>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AdminLayout>
    );
}
