import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AdminLayout from '@/layouts/app/admin-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Award, ChevronRight, Eye, FileText, TrendingUp, Users } from 'lucide-react';
import { useState } from 'react';

interface Theme {
    id: number;
    name: string;
    description: string;
    category: {
        id: number;
        name: string;
    };
    presentations_count: number;
    assigned_judges_count: number;
    presentations: Array<{
        id: number;
        title: string;
        presenter_name: string;
        institution: string;
        judge_scores: Array<{
            id: number;
            judge: {
                id: number;
                name: string;
                email: string;
                institution: string;
            };
            total_score: number;
            scored_at: string;
            score_details: Array<{
                criterion: {
                    id: number;
                    name: string;
                    max_score: number;
                };
                score: number;
            }>;
        }>;
    }>;
}

interface Props {
    themes: Theme[];
}

export default function JudgeScores({ themes }: Props) {
    const [selectedTheme, setSelectedTheme] = useState<number | null>(null);
    const [activeTab, setActiveTab] = useState<string>('overview');

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Dashboard',
            href: '/admin',
        },
        {
            title: 'Judge Scores',
            href: '/admin/judge-scores',
        },
    ];

    // Calculate summary statistics
    const totalPresentations = themes.reduce((sum, theme) => sum + theme.presentations_count, 0);
    const totalJudgeScores = themes.reduce(
        (sum, theme) => sum + theme.presentations.reduce((pSum, presentation) => pSum + presentation.judge_scores.length, 0),
        0,
    );
    const themesWithScores = themes.filter((theme) => theme.presentations.some((presentation) => presentation.judge_scores.length > 0)).length;

    const selectedThemeData = themes.find((theme) => theme.id === selectedTheme);

    return (
        <AdminLayout breadcrumbs={breadcrumbs}>
            <Head title="Judge Scores by Theme" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Judge Scores Dashboard</h1>
                        <p className="text-muted-foreground">Comprehensive view of all judge scoring activities</p>
                    </div>
                    <Button asChild>
                        <a href="/admin">
                            <ChevronRight className="mr-2 h-4 w-4" />
                            Back to Admin
                        </a>
                    </Button>
                </div>

                {/* Summary Cards */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Themes</CardTitle>
                            <FileText className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{themes.length}</div>
                            <p className="text-xs text-muted-foreground">Active themes</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Presentations</CardTitle>
                            <Award className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{totalPresentations}</div>
                            <p className="text-xs text-muted-foreground">All presentations</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Judge Scores</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{totalJudgeScores}</div>
                            <p className="text-xs text-muted-foreground">Total scores submitted</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Themes</CardTitle>
                            <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{themesWithScores}</div>
                            <p className="text-xs text-muted-foreground">Themes with scores</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Content */}
                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Theme List */}
                    <div className="lg:col-span-1">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <FileText className="h-5 w-5" />
                                    Themes
                                </CardTitle>
                                <CardDescription>Select a theme to view detailed scores</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {themes.map((theme) => {
                                        const totalScores = theme.presentations.reduce(
                                            (sum, presentation) => sum + presentation.judge_scores.length,
                                            0,
                                        );
                                        const avgScore =
                                            totalScores > 0
                                                ? theme.presentations.reduce(
                                                      (sum, presentation) =>
                                                          sum + presentation.judge_scores.reduce((sSum, score) => sSum + score.total_score, 0),
                                                      0,
                                                  ) / totalScores
                                                : 0;

                                        return (
                                            <div
                                                key={theme.id}
                                                className={`cursor-pointer rounded-lg border p-4 transition-all hover:bg-muted/50 ${
                                                    selectedTheme === theme.id ? 'border-primary bg-primary/5' : ''
                                                }`}
                                                onClick={() => setSelectedTheme(theme.id)}
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div className="flex-1">
                                                        <h3 className="font-semibold">{theme.name}</h3>
                                                        <p className="text-sm text-muted-foreground">{theme.category.name}</p>
                                                        <div className="mt-2 flex items-center gap-2">
                                                            <Badge variant="secondary" className="text-xs">
                                                                {theme.presentations_count} presentations
                                                            </Badge>
                                                            <Badge variant="outline" className="text-xs">
                                                                {totalScores} scores
                                                            </Badge>
                                                        </div>
                                                    </div>
                                                    {avgScore > 0 && (
                                                        <div className="text-right">
                                                            <div className="text-lg font-bold text-primary">{avgScore.toFixed(1)}</div>
                                                            <div className="text-xs text-muted-foreground">Avg</div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Theme Details */}
                    <div className="lg:col-span-2">
                        {selectedThemeData ? (
                            <Card>
                                <CardHeader>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <CardTitle className="flex items-center gap-2">
                                                <FileText className="h-5 w-5" />
                                                {selectedThemeData.name}
                                            </CardTitle>
                                            <CardDescription>
                                                {selectedThemeData.category.name} • {selectedThemeData.description}
                                            </CardDescription>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Badge variant="secondary">{selectedThemeData.presentations_count} Presentations</Badge>
                                            <Badge variant="outline">{selectedThemeData.assigned_judges_count} Judges</Badge>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                                        <TabsList className="grid w-full grid-cols-3">
                                            <TabsTrigger value="overview">Overview</TabsTrigger>
                                            <TabsTrigger value="presentations">Presentations</TabsTrigger>
                                            <TabsTrigger value="judges">Judges</TabsTrigger>
                                        </TabsList>

                                        <TabsContent value="overview" className="space-y-4">
                                            <div className="grid gap-4 md:grid-cols-3">
                                                <Card>
                                                    <CardHeader className="pb-2">
                                                        <CardTitle className="text-sm">Total Scores</CardTitle>
                                                    </CardHeader>
                                                    <CardContent>
                                                        <div className="text-2xl font-bold">
                                                            {selectedThemeData.presentations.reduce(
                                                                (sum, presentation) => sum + presentation.judge_scores.length,
                                                                0,
                                                            )}
                                                        </div>
                                                    </CardContent>
                                                </Card>
                                                <Card>
                                                    <CardHeader className="pb-2">
                                                        <CardTitle className="text-sm">Average Score</CardTitle>
                                                    </CardHeader>
                                                    <CardContent>
                                                        <div className="text-2xl font-bold text-primary">
                                                            {(() => {
                                                                const totalScores = selectedThemeData.presentations.reduce(
                                                                    (sum, presentation) => sum + presentation.judge_scores.length,
                                                                    0,
                                                                );
                                                                const avgScore =
                                                                    totalScores > 0
                                                                        ? selectedThemeData.presentations.reduce(
                                                                              (sum, presentation) =>
                                                                                  sum +
                                                                                  presentation.judge_scores.reduce(
                                                                                      (sSum, score) => sSum + score.total_score,
                                                                                      0,
                                                                                  ),
                                                                              0,
                                                                          ) / totalScores
                                                                        : 0;
                                                                return avgScore.toFixed(1);
                                                            })()}
                                                        </div>
                                                    </CardContent>
                                                </Card>
                                                <Card>
                                                    <CardHeader className="pb-2">
                                                        <CardTitle className="text-sm">Scored Presentations</CardTitle>
                                                    </CardHeader>
                                                    <CardContent>
                                                        <div className="text-2xl font-bold">
                                                            {selectedThemeData.presentations.filter((p) => p.judge_scores.length > 0).length}
                                                        </div>
                                                    </CardContent>
                                                </Card>
                                            </div>
                                        </TabsContent>

                                        <TabsContent value="presentations" className="space-y-4">
                                            {selectedThemeData.presentations.length > 0 ? (
                                                <div className="space-y-4">
                                                    {selectedThemeData.presentations.map((presentation) => (
                                                        <Card key={presentation.id} className="border-l-4 border-l-primary">
                                                            <CardHeader className="pb-3">
                                                                <div className="flex items-center justify-between">
                                                                    <div>
                                                                        <CardTitle className="text-lg">{presentation.title}</CardTitle>
                                                                        <CardDescription>
                                                                            {presentation.presenter_name} • {presentation.institution}
                                                                        </CardDescription>
                                                                    </div>
                                                                    <div className="text-right">
                                                                        <Badge variant="outline">{presentation.judge_scores.length} Scores</Badge>
                                                                        {presentation.judge_scores.length > 0 && (
                                                                            <div className="mt-1 text-sm font-bold text-primary">
                                                                                {(
                                                                                    presentation.judge_scores.reduce(
                                                                                        (sum, score) => sum + score.total_score,
                                                                                        0,
                                                                                    ) / presentation.judge_scores.length
                                                                                ).toFixed(2)}
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </CardHeader>
                                                            {presentation.judge_scores.length > 0 && (
                                                                <CardContent>
                                                                    <div className="space-y-3">
                                                                        {presentation.judge_scores.map((score) => (
                                                                            <div
                                                                                key={score.id}
                                                                                className="flex items-center justify-between rounded-lg border p-3"
                                                                            >
                                                                                <div className="flex items-center space-x-3">
                                                                                    <Users className="h-4 w-4 text-muted-foreground" />
                                                                                    <div>
                                                                                        <div className="font-medium">{score.judge.name}</div>
                                                                                        <div className="text-sm text-muted-foreground">
                                                                                            {score.judge.institution}
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="text-right">
                                                                                    <div className="text-lg font-bold text-primary">
                                                                                        {score.total_score}
                                                                                    </div>
                                                                                    <div className="text-xs text-muted-foreground">
                                                                                        {score.scored_at}
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </CardContent>
                                                            )}
                                                        </Card>
                                                    ))}
                                                </div>
                                            ) : (
                                                <div className="py-8 text-center text-muted-foreground">
                                                    <FileText className="mx-auto mb-4 h-12 w-12 opacity-50" />
                                                    <h3 className="mb-2 text-lg font-semibold">No presentations</h3>
                                                    <p>This theme doesn't have any presentations yet.</p>
                                                </div>
                                            )}
                                        </TabsContent>

                                        <TabsContent value="judges" className="space-y-4">
                                            {(() => {
                                                const judgeStats = new Map();
                                                selectedThemeData.presentations.forEach((presentation) => {
                                                    presentation.judge_scores.forEach((score) => {
                                                        if (!judgeStats.has(score.judge.id)) {
                                                            judgeStats.set(score.judge.id, {
                                                                judge: score.judge,
                                                                scores: [],
                                                                totalScore: 0,
                                                                count: 0,
                                                            });
                                                        }
                                                        const judge = judgeStats.get(score.judge.id);
                                                        // Add presentation information to the score
                                                        const scoreWithPresentation = {
                                                            ...score,
                                                            presentation: {
                                                                id: presentation.id,
                                                                title: presentation.title,
                                                                presenter_name: presentation.presenter_name,
                                                                institution: presentation.institution,
                                                            },
                                                        };
                                                        judge.scores.push(scoreWithPresentation);
                                                        judge.totalScore += score.total_score;
                                                        judge.count++;
                                                    });
                                                });

                                                return judgeStats.size > 0 ? (
                                                    <div className="space-y-4">
                                                        {Array.from(judgeStats.values()).map((judgeData) => (
                                                            <Card key={judgeData.judge.id}>
                                                                <CardHeader className="pb-3">
                                                                    <div className="flex items-center justify-between">
                                                                        <div className="flex items-center space-x-3">
                                                                            <Users className="h-5 w-5 text-primary" />
                                                                            <div>
                                                                                <CardTitle className="text-lg">{judgeData.judge.name}</CardTitle>
                                                                                <CardDescription>
                                                                                    {judgeData.judge.email} • {judgeData.judge.institution}
                                                                                </CardDescription>
                                                                            </div>
                                                                        </div>
                                                                        <div className="text-right">
                                                                            <div className="text-xl font-bold text-primary">
                                                                                {judgeData.totalScore / judgeData.count}
                                                                            </div>
                                                                            <div className="text-sm text-muted-foreground">
                                                                                {judgeData.count} scores
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </CardHeader>
                                                                <CardContent>
                                                                    <div className="space-y-2">
                                                                        {judgeData.scores.map((score: any) => (
                                                                            <div
                                                                                key={score.id}
                                                                                className="flex items-center justify-between rounded-lg border p-2"
                                                                            >
                                                                                <div>
                                                                                    <div className="font-medium">{score.presentation.title}</div>
                                                                                    <div className="text-sm text-muted-foreground">
                                                                                        {score.presentation.presenter_name} •{' '}
                                                                                        {score.presentation.institution}
                                                                                    </div>
                                                                                    <div className="text-xs text-muted-foreground">
                                                                                        {score.scored_at}
                                                                                    </div>
                                                                                </div>
                                                                                <div className="text-right">
                                                                                    <div className="font-bold text-primary">{score.total_score}</div>
                                                                                </div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </CardContent>
                                                            </Card>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <div className="py-8 text-center text-muted-foreground">
                                                        <Users className="mx-auto mb-4 h-12 w-12 opacity-50" />
                                                        <h3 className="mb-2 text-lg font-semibold">No judge scores</h3>
                                                        <p>No judges have submitted scores for this theme yet.</p>
                                                    </div>
                                                );
                                            })()}
                                        </TabsContent>
                                    </Tabs>
                                </CardContent>
                            </Card>
                        ) : (
                            <Card>
                                <CardContent className="py-12 text-center">
                                    <Eye className="mx-auto mb-4 h-12 w-12 opacity-50" />
                                    <h3 className="mb-2 text-lg font-semibold">Select a Theme</h3>
                                    <p className="text-muted-foreground">Choose a theme from the list to view detailed scoring information</p>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
