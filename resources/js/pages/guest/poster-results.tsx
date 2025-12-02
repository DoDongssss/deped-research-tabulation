import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import GuestLayout from '@/layouts/guest-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Award, BarChart3, CheckCircle, Clock, FileText, TrendingUp, Trophy } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Guest Dashboard',
        href: '/guest',
    },
    {
        title: 'Poster Results',
        href: '/guest/poster-results',
    },
];

interface Theme {
    id: number;
    name: string;
    description: string;
    presentations: Array<{
        id: number;
        title: string;
        presenter_name: string;
        institution: string;
        judgeScores: Array<{
            id: number;
            judge: {
                name: string;
            };
        }>;
    }>;
}

interface PageProps {
    auth: {
        user: any;
    };
    themes: Theme[];
    [key: string]: any;
}

export default function PosterResults() {
    const { auth, themes } = usePage<PageProps>().props;

    const getProgressColor = (percentage: number) => {
        if (percentage >= 80) return 'bg-green-500';
        if (percentage >= 60) return 'bg-blue-500';
        if (percentage >= 40) return 'bg-yellow-500';
        return 'bg-red-500';
    };

    const getProgressText = (percentage: number) => {
        if (percentage >= 80) return 'Excellent Progress';
        if (percentage >= 60) return 'Good Progress';
        if (percentage >= 40) return 'Moderate Progress';
        return 'Needs Attention';
    };

    const getProgressBadge = (percentage: number) => {
        if (percentage >= 80) return <Badge className="bg-green-100 text-green-800">Excellent</Badge>;
        if (percentage >= 60) return <Badge className="bg-blue-100 text-blue-800">Good</Badge>;
        if (percentage >= 40) return <Badge className="bg-yellow-100 text-yellow-800">Moderate</Badge>;
        return <Badge className="bg-red-100 text-red-800">Needs Attention</Badge>;
    };

    const getCategoryBadge = (category: string) => {
        if (category === 'Oral') return <Badge className="bg-blue-100 text-blue-800">Oral</Badge>;
        if (category === 'Poster') return <Badge className="bg-green-100 text-green-800">Poster</Badge>;
        return <Badge variant="secondary">{category}</Badge>;
    };

    return (
        <GuestLayout title="Poster Presentation Progress" description="View scoring progress for poster presentations" breadcrumbs={breadcrumbs}>
            <Head title="Poster Presentation Progress - 11th Division Research Congress" />

            {/* Statistics */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Presentations</CardTitle>
                        <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{themes.reduce((total, theme) => total + theme.presentations.length, 0)}</div>
                        <p className="text-xs text-muted-foreground">Poster presentations</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Completed Scoring</CardTitle>
                        <CheckCircle className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {themes.reduce((total, theme) => total + theme.presentations.filter((p) => p.judgeScores.length > 0).length, 0)}
                        </div>
                        <p className="text-xs text-muted-foreground">Fully scored</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">In Progress</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {themes.reduce(
                                (total, theme) =>
                                    total + theme.presentations.filter((p) => p.judgeScores.length > 0 && p.judgeScores.length < 3).length,
                                0,
                            )}
                        </div>
                        <p className="text-xs text-muted-foreground">Partially scored</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Average Progress</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {(() => {
                                const totalPresentations = themes.reduce((total, theme) => total + theme.presentations.length, 0);
                                const totalScores = themes.reduce(
                                    (total, theme) => total + theme.presentations.reduce((sum, p) => sum + p.judgeScores.length, 0),
                                    0,
                                );
                                return totalPresentations > 0 ? Math.round((totalScores / (totalPresentations * 3)) * 100) : 0;
                            })()}
                            %
                        </div>
                        <p className="text-xs text-muted-foreground">Scoring completion</p>
                    </CardContent>
                </Card>
            </div>

            {/* Theme Progress */}
            <div className="space-y-6">
                {themes.map((theme) => (
                    <Card key={theme.id}>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle className="flex items-center gap-2">
                                        <Award className="h-5 w-5" />
                                        {theme.name}
                                    </CardTitle>
                                    <CardDescription>{theme.description}</CardDescription>
                                </div>
                                <Badge variant="secondary">{theme.presentations.length} presentations</Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {theme.presentations.length > 0 ? (
                                <div className="overflow-x-auto">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Presentation Title</TableHead>
                                                <TableHead>Presenter</TableHead>
                                                <TableHead className="hidden md:table-cell">Institution</TableHead>
                                                <TableHead>Scoring Progress</TableHead>
                                                <TableHead className="hidden lg:table-cell">Judges Scored</TableHead>
                                                <TableHead>Status</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {theme.presentations.map((presentation) => {
                                                const totalJudges = 3; // Assuming 3 judges per presentation
                                                const scoredJudges = presentation.judgeScores.length;
                                                const progressPercentage = (scoredJudges / totalJudges) * 100;

                                                return (
                                                    <TableRow key={presentation.id}>
                                                        <TableCell>
                                                            <div className="max-w-xs">
                                                                <p className="truncate font-medium" title={presentation.title}>
                                                                    {presentation.title}
                                                                </p>
                                                            </div>
                                                        </TableCell>
                                                        <TableCell>
                                                            <p className="text-sm">{presentation.presenter_name}</p>
                                                        </TableCell>
                                                        <TableCell className="hidden md:table-cell">
                                                            <p className="text-sm text-muted-foreground">{presentation.institution}</p>
                                                        </TableCell>
                                                        <TableCell>
                                                            <div className="space-y-2">
                                                                <div className="flex items-center justify-between">
                                                                    <span className="text-sm font-medium">
                                                                        {scoredJudges}/{totalJudges} judges
                                                                    </span>
                                                                    <span className="text-sm text-muted-foreground">
                                                                        {progressPercentage.toFixed(0)}%
                                                                    </span>
                                                                </div>
                                                                <div className="relative h-2 w-full overflow-hidden rounded-full bg-gray-200">
                                                                    <div
                                                                        className={`h-full transition-all ${getProgressColor(progressPercentage)}`}
                                                                        style={{ width: `${progressPercentage}%` }}
                                                                    />
                                                                </div>
                                                                <p className="text-xs text-muted-foreground">{getProgressText(progressPercentage)}</p>
                                                            </div>
                                                        </TableCell>
                                                        <TableCell className="hidden lg:table-cell">
                                                            <div className="space-y-1">
                                                                {presentation.judgeScores.map((score) => (
                                                                    <div key={score.id} className="flex items-center gap-2">
                                                                        <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                                                        <span className="text-xs text-muted-foreground">{score.judge.name}</span>
                                                                    </div>
                                                                ))}
                                                                {Array.from({ length: totalJudges - scoredJudges }).map((_, index) => (
                                                                    <div key={`pending-${index}`} className="flex items-center gap-2">
                                                                        <div className="h-2 w-2 rounded-full bg-gray-300"></div>
                                                                        <span className="text-xs text-muted-foreground">Pending</span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </TableCell>
                                                        <TableCell>
                                                            {progressPercentage === 100 ? (
                                                                <Badge className="bg-green-100 text-green-800">
                                                                    <CheckCircle className="mr-1 h-3 w-3" />
                                                                    Complete
                                                                </Badge>
                                                            ) : progressPercentage > 0 ? (
                                                                <Badge className="bg-yellow-100 text-yellow-800">
                                                                    <Clock className="mr-1 h-3 w-3" />
                                                                    In Progress
                                                                </Badge>
                                                            ) : (
                                                                <Badge variant="outline">
                                                                    <Clock className="mr-1 h-3 w-3" />
                                                                    Pending
                                                                </Badge>
                                                            )}
                                                        </TableCell>
                                                    </TableRow>
                                                );
                                            })}
                                        </TableBody>
                                    </Table>
                                </div>
                            ) : (
                                <div className="py-8 text-center">
                                    <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
                                    <h3 className="mt-4 text-lg font-semibold">No Presentations</h3>
                                    <p className="text-muted-foreground">No presentations have been added to this theme yet.</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Quick Actions */}
            <Card>
                <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                    <CardDescription>Navigate to other progress pages</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-4">
                        <Button asChild variant="outline">
                            <Link href="/guest/oral-results">
                                <BarChart3 className="mr-2 h-4 w-4" />
                                Oral Progress
                            </Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link href="/guest/overall-rankings">
                                <Trophy className="mr-2 h-4 w-4" />
                                Overall Rankings
                            </Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link href="/guest/theme-results">
                                <Award className="mr-2 h-4 w-4" />
                                Theme Progress
                            </Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </GuestLayout>
    );
}
