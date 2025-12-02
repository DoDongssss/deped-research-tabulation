import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import GuestLayout from '@/layouts/guest-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { Award, BarChart3, Calendar, CheckCircle, Clock, Eye, FileText, TrendingUp, Users } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Guest Dashboard',
        href: '/guest',
    },
];

interface AuthUser {
    id: number;
    name: string;
    email: string;
    institution: string;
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
        total_presentations: number;
        completed_scoring: number;
        total_themes: number;
        total_categories: number;
    };
    [key: string]: any;
}

export default function GuestDashboard() {
    const { auth, stats } = usePage<PageProps>().props;
    const user = auth.user;

    // Default stats if not provided
    const defaultStats = {
        total_presentations: 0,
        completed_scoring: 0,
        total_themes: 0,
        total_categories: 0,
    };

    const currentStats = stats || defaultStats;
    const completionRate =
        currentStats.total_presentations > 0 ? Math.round((currentStats.completed_scoring / currentStats.total_presentations) * 100) : 0;

    return (
        <GuestLayout
            title="Guest Dashboard"
            description="View tabulation results and presentation rankings for the 11th Division Research Congress"
            showBackButton={false}
            breadcrumbs={breadcrumbs}
        >
            <Head title="Guest Dashboard - 11th Division Research Congress" />

            {/* Statistics Overview */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Presentations</CardTitle>
                        <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{currentStats.total_presentations}</div>
                        <p className="text-xs text-muted-foreground">Research presentations</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Scoring Progress</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{completionRate}%</div>
                        <p className="text-xs text-muted-foreground">
                            {currentStats.completed_scoring} of {currentStats.total_presentations} scored
                        </p>
                        <Progress value={completionRate} className="mt-2" />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Research Themes</CardTitle>
                        <Award className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{currentStats.total_themes}</div>
                        <p className="text-xs text-muted-foreground">Active themes</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Categories</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{currentStats.total_categories}</div>
                        <p className="text-xs text-muted-foreground">Oral & Poster</p>
                    </CardContent>
                </Card>
            </div>

            {/* Welcome Section */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Eye className="h-5 w-5" />
                        Welcome to the 11th Division Research Congress
                    </CardTitle>
                    <CardDescription>View real-time tabulation results and presentation rankings</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                            This system provides comprehensive access to presentation results, scoring details, and final rankings for the 11th
                            Division Research Congress. Navigate through different sections to explore oral and poster presentation results.
                        </p>
                        <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="text-sm text-muted-foreground">Real-time updates available</span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Navigation Buttons */}
            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BarChart3 className="h-5 w-5" />
                            Oral Presentations
                        </CardTitle>
                        <CardDescription>View scoring progress for oral presentations</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button asChild className="w-full">
                            <a href="/guest/oral-results">
                                <BarChart3 className="mr-2 h-4 w-4" />
                                View Oral Progress
                            </a>
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5" />
                            Poster Presentations
                        </CardTitle>
                        <CardDescription>View scoring progress for poster presentations</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button asChild className="w-full">
                            <a href="/guest/poster-results">
                                <FileText className="mr-2 h-4 w-4" />
                                View Poster Progress
                            </a>
                        </Button>
                    </CardContent>
                </Card>
            </div>

            {/* System Information */}
            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Calendar className="h-5 w-5" />
                            About the Tabulation System
                        </CardTitle>
                        <CardDescription>Information about the scoring and ranking process</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="space-y-3">
                                <div className="flex items-start gap-3">
                                    <CheckCircle className="mt-0.5 h-5 w-5 text-green-600" />
                                    <div>
                                        <h4 className="font-semibold">Scoring Process</h4>
                                        <p className="text-sm text-muted-foreground">
                                            Each presentation is evaluated by multiple judges using standardized rubrics for oral and poster
                                            presentations. Scores are averaged to determine final rankings.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <CheckCircle className="mt-0.5 h-5 w-5 text-green-600" />
                                    <div>
                                        <h4 className="font-semibold">Categories</h4>
                                        <p className="text-sm text-muted-foreground">
                                            Presentations are categorized into Oral and Poster categories, with multiple research themes within each
                                            category.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <CheckCircle className="mt-0.5 h-5 w-5 text-green-600" />
                                    <div>
                                        <h4 className="font-semibold">Real-time Updates</h4>
                                        <p className="text-sm text-muted-foreground">
                                            Results are updated in real-time as judges complete their scoring. Final rankings are calculated once all
                                            presentations in a theme have been scored.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Clock className="h-5 w-5" />
                            System Status
                        </CardTitle>
                        <CardDescription>Current status of the tabulation system</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between rounded-lg border p-3">
                                <div className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                    <div>
                                        <p className="text-sm font-medium">System Active</p>
                                        <p className="text-xs text-muted-foreground">Tabulation system is operational</p>
                                    </div>
                                </div>
                                <span className="text-xs text-muted-foreground">Online</span>
                            </div>

                            <div className="flex items-center justify-between rounded-lg border p-3">
                                <div className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                                    <div>
                                        <p className="text-sm font-medium">Results Available</p>
                                        <p className="text-xs text-muted-foreground">View results as they become available</p>
                                    </div>
                                </div>
                                <span className="text-xs text-muted-foreground">Ready</span>
                            </div>

                            <div className="flex items-center justify-between rounded-lg border p-3">
                                <div className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-yellow-500"></div>
                                    <div>
                                        <p className="text-sm font-medium">Scoring in Progress</p>
                                        <p className="text-xs text-muted-foreground">Judges are actively scoring presentations</p>
                                    </div>
                                </div>
                                <span className="text-xs text-muted-foreground">Active</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Event Information */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Award className="h-5 w-5" />
                        11th Division Research Congress
                    </CardTitle>
                    <CardDescription>Event details and information</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-3">
                        <div className="space-y-2">
                            <h4 className="font-semibold">Event Date</h4>
                            <p className="text-sm text-muted-foreground">March 2025</p>
                        </div>
                        <div className="space-y-2">
                            <h4 className="font-semibold">Location</h4>
                            <p className="text-sm text-muted-foreground">Division Conference Center</p>
                        </div>
                        <div className="space-y-2">
                            <h4 className="font-semibold">Organizer</h4>
                            <p className="text-sm text-muted-foreground">Department of Education</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </GuestLayout>
    );
}
