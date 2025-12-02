import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import GuestLayout from '@/layouts/guest-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Award, BarChart3, Crown, FileText, Medal, Star, Trophy } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Guest Dashboard',
        href: '/guest',
    },
    {
        title: 'Winners',
        href: '/guest/winners',
    },
];

interface Winner {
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
    final_result: {
        average_score: number;
        rank_in_theme: number;
        rank_overall: number;
        total_judges_scored: number;
    };
}

interface PageProps {
    auth: {
        user: any;
    };
    winners: Winner[];
    [key: string]: any;
}

export default function Winners() {
    const { auth, winners } = usePage<PageProps>().props;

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

    const getOverallRankBadge = (rank: number) => {
        if (rank === 1) return <Badge className="bg-yellow-100 text-yellow-800">🥇 1st Overall</Badge>;
        if (rank === 2) return <Badge className="bg-gray-100 text-gray-800">🥈 2nd Overall</Badge>;
        if (rank === 3) return <Badge className="bg-orange-100 text-orange-800">🥉 3rd Overall</Badge>;
        return <Badge variant="secondary">{rank}th Overall</Badge>;
    };

    return (
        <GuestLayout title="Winners" description="View the top winners of the 11th Division Research Congress" breadcrumbs={breadcrumbs}>
            <Head title="Winners - 11th Division Research Congress" />

            {/* Hero Section */}
            <Card className="border-yellow-200 bg-gradient-to-r from-yellow-50 to-orange-50">
                <CardHeader className="text-center">
                    <div className="mb-4 flex justify-center">
                        <div className="rounded-full bg-yellow-100 p-3">
                            <Crown className="h-8 w-8 text-yellow-600" />
                        </div>
                    </div>
                    <CardTitle className="text-2xl font-bold text-gray-900">🏆 Winners</CardTitle>
                    <CardDescription className="text-lg">
                        Congratulations to the top performers of the 11th Division Research Congress
                    </CardDescription>
                </CardHeader>
            </Card>

            {/* Statistics */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Winners</CardTitle>
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{winners.length}</div>
                        <p className="text-xs text-muted-foreground">Top performers</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Oral Winners</CardTitle>
                        <BarChart3 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{winners.filter((w) => w.theme.category.name === 'Oral').length}</div>
                        <p className="text-xs text-muted-foreground">Oral presentations</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Poster Winners</CardTitle>
                        <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{winners.filter((w) => w.theme.category.name === 'Poster').length}</div>
                        <p className="text-xs text-muted-foreground">Poster presentations</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Average Score</CardTitle>
                        <Star className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {winners.length > 0
                                ? formatScore(winners.reduce((sum, w) => sum + w.final_result.average_score, 0) / winners.length)
                                : '0.00'}
                        </div>
                        <p className="text-xs text-muted-foreground">Top performers average</p>
                    </CardContent>
                </Card>
            </div>

            {/* Winners Table */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Trophy className="h-5 w-5" />
                        Top Winners
                    </CardTitle>
                    <CardDescription>Top 10 overall performers across all categories</CardDescription>
                </CardHeader>
                <CardContent>
                    {winners.length > 0 ? (
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Overall Rank</TableHead>
                                        <TableHead>Presentation Title</TableHead>
                                        <TableHead>Presenter</TableHead>
                                        <TableHead className="hidden md:table-cell">Institution</TableHead>
                                        <TableHead>Theme</TableHead>
                                        <TableHead>Category</TableHead>
                                        <TableHead>Score</TableHead>
                                        <TableHead className="hidden lg:table-cell">Theme Rank</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {winners.map((winner, index) => (
                                        <TableRow key={winner.id} className={index < 3 ? 'bg-gradient-to-r from-yellow-50 to-orange-50' : ''}>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    {index === 0 && <Crown className="h-4 w-4 text-yellow-500" />}
                                                    {index === 1 && <Medal className="h-4 w-4 text-gray-500" />}
                                                    {index === 2 && <Medal className="h-4 w-4 text-orange-500" />}
                                                    {getOverallRankBadge(winner.final_result.rank_overall)}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="max-w-xs">
                                                    <p className="truncate font-medium" title={winner.title}>
                                                        {winner.title}
                                                    </p>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <p className="text-sm font-medium">{winner.presenter_name}</p>
                                            </TableCell>
                                            <TableCell className="hidden md:table-cell">
                                                <p className="text-sm text-muted-foreground">{winner.institution}</p>
                                            </TableCell>
                                            <TableCell>
                                                <p className="text-sm">{winner.theme.name}</p>
                                            </TableCell>
                                            <TableCell>{getCategoryBadge(winner.theme.category.name)}</TableCell>
                                            <TableCell>
                                                <span className={getScoreColor(winner.final_result.average_score)}>
                                                    {formatScore(winner.final_result.average_score)}
                                                </span>
                                            </TableCell>
                                            <TableCell className="hidden lg:table-cell">{getRankBadge(winner.final_result.rank_in_theme)}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    ) : (
                        <div className="py-12 text-center">
                            <Trophy className="mx-auto h-16 w-16 text-muted-foreground" />
                            <h3 className="mt-4 text-xl font-semibold">No Winners Yet</h3>
                            <p className="text-muted-foreground">
                                Winners will be displayed here once the scoring is complete and results are calculated.
                            </p>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Top 3 Winners Highlight */}
            {winners.length >= 3 && (
                <div className="grid gap-6 md:grid-cols-3">
                    {/* 1st Place */}
                    <Card className="border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50">
                        <CardHeader className="text-center">
                            <div className="mb-4 flex justify-center">
                                <div className="rounded-full bg-yellow-100 p-4">
                                    <Crown className="h-8 w-8 text-yellow-600" />
                                </div>
                            </div>
                            <CardTitle className="text-lg font-bold">🥇 1st Place</CardTitle>
                        </CardHeader>
                        <CardContent className="text-center">
                            <h4 className="mb-2 text-lg font-semibold">{winners[0].title}</h4>
                            <p className="mb-2 text-sm text-muted-foreground">{winners[0].presenter_name}</p>
                            <p className="mb-3 text-sm text-muted-foreground">{winners[0].institution}</p>
                            <div className="mb-3 flex justify-center gap-2">
                                {getCategoryBadge(winners[0].theme.category.name)}
                                <Badge variant="secondary">{winners[0].theme.name}</Badge>
                            </div>
                            <div className="text-2xl font-bold text-yellow-600">{formatScore(winners[0].final_result.average_score)}</div>
                            <p className="text-xs text-muted-foreground">Average Score</p>
                        </CardContent>
                    </Card>

                    {/* 2nd Place */}
                    <Card className="border-gray-200 bg-gradient-to-br from-gray-50 to-slate-50">
                        <CardHeader className="text-center">
                            <div className="mb-4 flex justify-center">
                                <div className="rounded-full bg-gray-100 p-4">
                                    <Medal className="h-8 w-8 text-gray-600" />
                                </div>
                            </div>
                            <CardTitle className="text-lg font-bold">🥈 2nd Place</CardTitle>
                        </CardHeader>
                        <CardContent className="text-center">
                            <h4 className="mb-2 text-lg font-semibold">{winners[1].title}</h4>
                            <p className="mb-2 text-sm text-muted-foreground">{winners[1].presenter_name}</p>
                            <p className="mb-3 text-sm text-muted-foreground">{winners[1].institution}</p>
                            <div className="mb-3 flex justify-center gap-2">
                                {getCategoryBadge(winners[1].theme.category.name)}
                                <Badge variant="secondary">{winners[1].theme.name}</Badge>
                            </div>
                            <div className="text-2xl font-bold text-gray-600">{formatScore(winners[1].final_result.average_score)}</div>
                            <p className="text-xs text-muted-foreground">Average Score</p>
                        </CardContent>
                    </Card>

                    {/* 3rd Place */}
                    <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-amber-50">
                        <CardHeader className="text-center">
                            <div className="mb-4 flex justify-center">
                                <div className="rounded-full bg-orange-100 p-4">
                                    <Medal className="h-8 w-8 text-orange-600" />
                                </div>
                            </div>
                            <CardTitle className="text-lg font-bold">🥉 3rd Place</CardTitle>
                        </CardHeader>
                        <CardContent className="text-center">
                            <h4 className="mb-2 text-lg font-semibold">{winners[2].title}</h4>
                            <p className="mb-2 text-sm text-muted-foreground">{winners[2].presenter_name}</p>
                            <p className="mb-3 text-sm text-muted-foreground">{winners[2].institution}</p>
                            <div className="mb-3 flex justify-center gap-2">
                                {getCategoryBadge(winners[2].theme.category.name)}
                                <Badge variant="secondary">{winners[2].theme.name}</Badge>
                            </div>
                            <div className="text-2xl font-bold text-orange-600">{formatScore(winners[2].final_result.average_score)}</div>
                            <p className="text-xs text-muted-foreground">Average Score</p>
                        </CardContent>
                    </Card>
                </div>
            )}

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
                                <BarChart3 className="mr-2 h-4 w-4" />
                                Oral Results
                            </Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link href="/guest/poster-results">
                                <FileText className="mr-2 h-4 w-4" />
                                Poster Results
                            </Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link href="/guest/overall-rankings">
                                <Award className="mr-2 h-4 w-4" />
                                Overall Rankings
                            </Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link href="/guest/theme-results">
                                <Trophy className="mr-2 h-4 w-4" />
                                Theme Results
                            </Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </GuestLayout>
    );
}
