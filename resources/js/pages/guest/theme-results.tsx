import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import GuestLayout from '@/layouts/guest-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import axios from 'axios';
import { Award, BarChart3, CheckCircle, Clock, FileText, Printer, TrendingUp, Trophy } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Guest Dashboard',
        href: '/guest',
    },
    {
        title: 'Theme Results',
        href: '/guest/theme-results',
    },
];

interface Theme {
    id: number;
    name: string;
    description: string;
    category: {
        name: string;
    };
    presentations: Array<{
        id: number;
        title: string;
        presenter_name: string;
        institution: string;
        final_result?: {
            average_score: number;
            rank_in_theme: number;
            total_judges_scored: number;
        };
    }>;
}

interface PageProps {
    auth: {
        user: any;
    };
    themes: Theme[];
    [key: string]: any;
}

export default function ThemeResults() {
    const { auth, themes } = usePage<PageProps>().props;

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

    const oralThemes = themes.filter((theme) => theme.category.name === 'Oral');
    const posterThemes = themes.filter((theme) => theme.category.name === 'Poster');

    const handleViewJudgeScoresPDF = async (themeId: number) => {
        try {
            const response = await axios.get(`/guest/themes/${themeId}/judge-scores-pdf`, {
                responseType: 'blob',
            });

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `judge-scores-theme-${themeId}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('Failed to generate PDF. Please try again.');
        }
    };

    return (
        <GuestLayout title="Theme Results" description="View results by specific research themes" breadcrumbs={breadcrumbs}>
            <Head title="Theme Results - 11th Division Research Congress" />

            {/* Statistics */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Themes</CardTitle>
                        <Award className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{themes.length}</div>
                        <p className="text-xs text-muted-foreground">Research themes</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Oral Themes</CardTitle>
                        <BarChart3 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{oralThemes.length}</div>
                        <p className="text-xs text-muted-foreground">Oral presentation themes</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Poster Themes</CardTitle>
                        <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{posterThemes.length}</div>
                        <p className="text-xs text-muted-foreground">Poster presentation themes</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Presentations</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{themes.reduce((total, theme) => total + theme.presentations.length, 0)}</div>
                        <p className="text-xs text-muted-foreground">All presentations</p>
                    </CardContent>
                </Card>
            </div>

            {/* Oral Themes */}
            {oralThemes.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BarChart3 className="h-5 w-5" />
                            Oral Presentation Themes
                        </CardTitle>
                        <CardDescription>Results for oral presentation themes</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            {oralThemes.map((theme) => (
                                <div key={theme.id} className="rounded-lg border p-4">
                                    <div className="mb-4 flex items-center justify-between">
                                        <div>
                                            <h3 className="text-lg font-semibold">{theme.name}</h3>
                                            <p className="text-sm text-muted-foreground">{theme.description}</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => handleViewJudgeScoresPDF(theme.id)}
                                                className="flex items-center gap-1"
                                            >
                                                <Printer className="h-3 w-3" />
                                                Judge Scores PDF
                                            </Button>
                                            <Badge variant="secondary">{theme.presentations.length} presentations</Badge>
                                        </div>
                                    </div>

                                    {theme.presentations.length > 0 ? (
                                        <div className="overflow-x-auto">
                                            <Table>
                                                <TableHeader>
                                                    <TableRow>
                                                        <TableHead>Rank</TableHead>
                                                        <TableHead>Presentation Title</TableHead>
                                                        <TableHead>Presenter</TableHead>
                                                        <TableHead className="hidden md:table-cell">Institution</TableHead>
                                                        <TableHead>Score</TableHead>
                                                        <TableHead className="hidden lg:table-cell">Judges</TableHead>
                                                        <TableHead>Status</TableHead>
                                                    </TableRow>
                                                </TableHeader>
                                                <TableBody>
                                                    {theme.presentations
                                                        .sort((a, b) => {
                                                            if (!a.final_result && !b.final_result) return 0;
                                                            if (!a.final_result) return 1;
                                                            if (!b.final_result) return -1;
                                                            return (a.final_result.rank_in_theme || 999) - (b.final_result.rank_in_theme || 999);
                                                        })
                                                        .map((presentation) => (
                                                            <TableRow key={presentation.id}>
                                                                <TableCell>
                                                                    {presentation.final_result ? (
                                                                        getRankBadge(presentation.final_result.rank_in_theme)
                                                                    ) : (
                                                                        <Badge variant="outline">Pending</Badge>
                                                                    )}
                                                                </TableCell>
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
                                                                    {presentation.final_result ? (
                                                                        <span className={getScoreColor(presentation.final_result.average_score)}>
                                                                            {presentation.final_result.average_score.toFixed(2)}
                                                                        </span>
                                                                    ) : (
                                                                        <span className="text-muted-foreground">-</span>
                                                                    )}
                                                                </TableCell>
                                                                <TableCell className="hidden lg:table-cell">
                                                                    {presentation.final_result ? (
                                                                        <span className="text-sm text-muted-foreground">
                                                                            {presentation.final_result.total_judges_scored} judges
                                                                        </span>
                                                                    ) : (
                                                                        <span className="text-muted-foreground">-</span>
                                                                    )}
                                                                </TableCell>
                                                                <TableCell>
                                                                    {presentation.final_result ? (
                                                                        <Badge className="bg-green-100 text-green-800">
                                                                            <CheckCircle className="mr-1 h-3 w-3" />
                                                                            Scored
                                                                        </Badge>
                                                                    ) : (
                                                                        <Badge variant="outline">
                                                                            <Clock className="mr-1 h-3 w-3" />
                                                                            Pending
                                                                        </Badge>
                                                                    )}
                                                                </TableCell>
                                                            </TableRow>
                                                        ))}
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
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Poster Themes */}
            {posterThemes.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5" />
                            Poster Presentation Themes
                        </CardTitle>
                        <CardDescription>Results for poster presentation themes</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            {posterThemes.map((theme) => (
                                <div key={theme.id} className="rounded-lg border p-4">
                                    <div className="mb-4 flex items-center justify-between">
                                        <div>
                                            <h3 className="text-lg font-semibold">{theme.name}</h3>
                                            <p className="text-sm text-muted-foreground">{theme.description}</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => handleViewJudgeScoresPDF(theme.id)}
                                                className="flex items-center gap-1"
                                            >
                                                <Printer className="h-3 w-3" />
                                                Judge Scores PDF
                                            </Button>
                                            <Badge variant="secondary">{theme.presentations.length} presentations</Badge>
                                        </div>
                                    </div>

                                    {theme.presentations.length > 0 ? (
                                        <div className="overflow-x-auto">
                                            <Table>
                                                <TableHeader>
                                                    <TableRow>
                                                        <TableHead>Rank</TableHead>
                                                        <TableHead>Presentation Title</TableHead>
                                                        <TableHead>Presenter</TableHead>
                                                        <TableHead className="hidden md:table-cell">Institution</TableHead>
                                                        <TableHead>Score</TableHead>
                                                        <TableHead className="hidden lg:table-cell">Judges</TableHead>
                                                        <TableHead>Status</TableHead>
                                                    </TableRow>
                                                </TableHeader>
                                                <TableBody>
                                                    {theme.presentations
                                                        .sort((a, b) => {
                                                            if (!a.final_result && !b.final_result) return 0;
                                                            if (!a.final_result) return 1;
                                                            if (!b.final_result) return -1;
                                                            return (a.final_result.rank_in_theme || 999) - (b.final_result.rank_in_theme || 999);
                                                        })
                                                        .map((presentation) => (
                                                            <TableRow key={presentation.id}>
                                                                <TableCell>
                                                                    {presentation.final_result ? (
                                                                        getRankBadge(presentation.final_result.rank_in_theme)
                                                                    ) : (
                                                                        <Badge variant="outline">Pending</Badge>
                                                                    )}
                                                                </TableCell>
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
                                                                    {presentation.final_result ? (
                                                                        <span className={getScoreColor(presentation.final_result.average_score)}>
                                                                            {presentation.final_result.average_score.toFixed(2)}
                                                                        </span>
                                                                    ) : (
                                                                        <span className="text-muted-foreground">-</span>
                                                                    )}
                                                                </TableCell>
                                                                <TableCell className="hidden lg:table-cell">
                                                                    {presentation.final_result ? (
                                                                        <span className="text-sm text-muted-foreground">
                                                                            {presentation.final_result.total_judges_scored} judges
                                                                        </span>
                                                                    ) : (
                                                                        <span className="text-muted-foreground">-</span>
                                                                    )}
                                                                </TableCell>
                                                                <TableCell>
                                                                    {presentation.final_result ? (
                                                                        <Badge className="bg-green-100 text-green-800">
                                                                            <CheckCircle className="mr-1 h-3 w-3" />
                                                                            Scored
                                                                        </Badge>
                                                                    ) : (
                                                                        <Badge variant="outline">
                                                                            <Clock className="mr-1 h-3 w-3" />
                                                                            Pending
                                                                        </Badge>
                                                                    )}
                                                                </TableCell>
                                                            </TableRow>
                                                        ))}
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
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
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
                                <Trophy className="mr-2 h-4 w-4" />
                                Overall Rankings
                            </Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link href="/guest/winners">
                                <Award className="mr-2 h-4 w-4" />
                                View Winners
                            </Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </GuestLayout>
    );
}
