import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import GuestLayout from '@/layouts/guest-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Award, BarChart3, FileText, TrendingUp, Trophy } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Guest Dashboard',
        href: '/guest',
    },
    {
        title: 'Overall Rankings',
        href: '/guest/overall-rankings',
    },
];

interface Result {
    id: number;
    title: string;
    presenter_name: string;
    institution: string;
    theme: {
        name: string;
        category: {
            name: string;
        };
    };
    oral_score: number;
    poster_score: number;
    combined_score: number;
    rank: number;
}

interface PageProps {
    auth: {
        user: any;
    };
    results: Result[];
    [key: string]: any;
}

export default function OverallRankings() {
    const { auth, results } = usePage<PageProps>().props;

    const formatScore = (score: any) => {
        return typeof score === 'number' ? score.toFixed(2) : '0.00';
    };

    const getRankBadge = (rank: number) => {
        if (rank === 1) return <Badge className="bg-yellow-100 text-yellow-800">🥇 1st</Badge>;
        if (rank === 2) return <Badge className="bg-gray-100 text-gray-800">🥈 2nd</Badge>;
        if (rank === 3) return <Badge className="bg-orange-100 text-orange-800">🥉 3rd</Badge>;
        return <Badge variant="secondary">{rank}</Badge>;
    };

    const getScoreColor = (score: number) => {
        if (score >= 90) return 'text-green-600 font-semibold';
        if (score >= 80) return 'text-blue-600 font-semibold';
        if (score >= 70) return 'text-yellow-600 font-semibold';
        return 'text-gray-600';
    };

    const getCategoryBadge = (category: string) => {
        if (category === 'Oral') return <Badge className="bg-blue-100 text-blue-800">Oral</Badge>;
        if (category === 'Poster') return <Badge className="bg-green-100 text-green-800">Poster</Badge>;
        return <Badge variant="secondary">{category}</Badge>;
    };

    return (
        <GuestLayout title="Overall Rankings" description="View comprehensive rankings across all categories and themes" breadcrumbs={breadcrumbs}>
            <Head title="Overall Rankings - 11th Division Research Congress" />

            {/* Statistics */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Presentations</CardTitle>
                        <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{results.length}</div>
                        <p className="text-xs text-muted-foreground">Ranked presentations</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Oral Presentations</CardTitle>
                        <Award className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{results.filter((r) => r.theme.category.name === 'Oral').length}</div>
                        <p className="text-xs text-muted-foreground">Oral category</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Poster Presentations</CardTitle>
                        <BarChart3 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{results.filter((r) => r.theme.category.name === 'Poster').length}</div>
                        <p className="text-xs text-muted-foreground">Poster category</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Average Score</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {results.length > 0 ? (results.reduce((sum, r) => sum + r.combined_score, 0) / results.length).toFixed(1) : '0.0'}
                        </div>
                        <p className="text-xs text-muted-foreground">Overall average</p>
                    </CardContent>
                </Card>
            </div>

            {/* Rankings Table */}
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="flex items-center gap-2">
                                <Trophy className="h-5 w-5" />
                                Overall Rankings
                            </CardTitle>
                            <CardDescription>Complete rankings of all presentations across categories</CardDescription>
                        </div>
                        <Badge variant="secondary">{results.length} presentations</Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    {results.length > 0 ? (
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Rank</TableHead>
                                        <TableHead>Presentation Title</TableHead>
                                        <TableHead>Presenter</TableHead>
                                        <TableHead className="hidden md:table-cell">Institution</TableHead>
                                        <TableHead className="hidden lg:table-cell">Category</TableHead>
                                        <TableHead className="hidden xl:table-cell">Theme</TableHead>
                                        <TableHead className="hidden lg:table-cell">Oral Score</TableHead>
                                        <TableHead className="hidden lg:table-cell">Poster Score</TableHead>
                                        <TableHead>Combined Score</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {results
                                        .sort((a, b) => a.rank - b.rank)
                                        .map((result, index) => (
                                            <TableRow key={result.id}>
                                                <TableCell>{getRankBadge(result.rank)}</TableCell>
                                                <TableCell>
                                                    <div className="max-w-xs">
                                                        <p className="truncate font-medium" title={result.title}>
                                                            {result.title}
                                                        </p>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <p className="text-sm">{result.presenter_name}</p>
                                                </TableCell>
                                                <TableCell className="hidden md:table-cell">
                                                    <p className="text-sm text-muted-foreground">{result.institution}</p>
                                                </TableCell>
                                                <TableCell className="hidden lg:table-cell">{getCategoryBadge(result.theme.category.name)}</TableCell>
                                                <TableCell className="hidden xl:table-cell">
                                                    <p className="text-sm text-muted-foreground">{result.theme.name}</p>
                                                </TableCell>
                                                <TableCell className="hidden lg:table-cell">
                                                    <span className={getScoreColor(result.oral_score)}>{formatScore(result.oral_score)}</span>
                                                </TableCell>
                                                <TableCell className="hidden lg:table-cell">
                                                    <span className={getScoreColor(result.poster_score)}>{formatScore(result.poster_score)}</span>
                                                </TableCell>
                                                <TableCell>
                                                    <span className={getScoreColor(result.combined_score)}>{formatScore(result.combined_score)}</span>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                </TableBody>
                            </Table>
                        </div>
                    ) : (
                        <div className="py-8 text-center">
                            <Trophy className="mx-auto h-12 w-12 text-muted-foreground" />
                            <h3 className="mt-4 text-lg font-semibold">No Rankings Available</h3>
                            <p className="text-muted-foreground">Rankings will appear here once scoring is completed.</p>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Category Breakdown */}
            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Award className="h-5 w-5" />
                            Top Oral Presentations
                        </CardTitle>
                        <CardDescription>Best performing oral presentations</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {results
                                .filter((r) => r.theme.category.name === 'Oral')
                                .sort((a, b) => a.rank - b.rank)
                                .slice(0, 5)
                                .map((result, index) => (
                                    <div key={result.id} className="flex items-center justify-between rounded-lg border p-3">
                                        <div className="flex items-center gap-3">
                                            {getRankBadge(result.rank)}
                                            <div>
                                                <p className="font-medium">{result.title}</p>
                                                <p className="text-sm text-muted-foreground">{result.presenter_name}</p>
                                            </div>
                                        </div>
                                        <span className={getScoreColor(result.oral_score)}>{formatScore(result.oral_score)}</span>
                                    </div>
                                ))}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BarChart3 className="h-5 w-5" />
                            Top Poster Presentations
                        </CardTitle>
                        <CardDescription>Best performing poster presentations</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {results
                                .filter((r) => r.theme.category.name === 'Poster')
                                .sort((a, b) => a.rank - b.rank)
                                .slice(0, 5)
                                .map((result, index) => (
                                    <div key={result.id} className="flex items-center justify-between rounded-lg border p-3">
                                        <div className="flex items-center gap-3">
                                            {getRankBadge(result.rank)}
                                            <div>
                                                <p className="font-medium">{result.title}</p>
                                                <p className="text-sm text-muted-foreground">{result.presenter_name}</p>
                                            </div>
                                        </div>
                                        <span className={getScoreColor(result.poster_score)}>{formatScore(result.poster_score)}</span>
                                    </div>
                                ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Quick Actions */}
            <Card>
                <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                    <CardDescription>Navigate to other result pages</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-4">
                        <Button asChild variant="outline">
                            <Link href="/guest/oral-results">
                                <Award className="mr-2 h-4 w-4" />
                                Oral Results
                            </Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link href="/guest/poster-results">
                                <BarChart3 className="mr-2 h-4 w-4" />
                                Poster Results
                            </Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link href="/guest/winners">
                                <Trophy className="mr-2 h-4 w-4" />
                                View Winners
                            </Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </GuestLayout>
    );
}
