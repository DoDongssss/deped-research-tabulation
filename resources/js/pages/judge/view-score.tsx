import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Head, usePage } from '@inertiajs/react';
import { ArrowLeft, CheckCircle, Star } from 'lucide-react';

interface ScoreDetail {
    criterion_name: string;
    rating: string;
    points_earned: number;
    max_points: number;
}

interface JudgeScore {
    total_score: number;
    comments: string;
    submitted_at: string;
    score_details: ScoreDetail[];
}

interface Presentation {
    id: number;
    title: string;
    presenter_name: string;
    municipality: string;
    abstract: string;
    theme: {
        id: number;
        name: string;
        category: {
            name: string;
        };
    };
}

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
    presentation: Presentation;
    judgeScore: JudgeScore;
    [key: string]: any;
}

export default function ViewScore() {
    const { auth, presentation, judgeScore } = usePage<PageProps>().props;
    const user = auth.user;

    const getRatingColor = (rating: string) => {
        switch (rating) {
            case 'excellent':
                return 'text-green-600 bg-green-100';
            case 'good':
                return 'text-blue-600 bg-blue-100';
            case 'fair':
                return 'text-orange-600 bg-orange-100';
            default:
                return 'text-gray-600 bg-gray-100';
        }
    };

    const getRatingLabel = (rating: string) => {
        switch (rating) {
            case 'excellent':
                return 'Excellent';
            case 'good':
                return 'Good';
            case 'fair':
                return 'Fair';
            default:
                return rating;
        }
    };

    const calculateTotalMaxPoints = () => {
        return judgeScore.score_details.reduce((total, detail) => total + detail.max_points, 0);
    };

    const getScorePercentage = () => {
        const maxPoints = calculateTotalMaxPoints();
        return maxPoints > 0 ? Math.round((judgeScore.total_score / maxPoints) * 100) : 0;
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Head title="View Score" />

            {/* Header */}
            <header className="border-b bg-white shadow-sm">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-24 items-center justify-between">
                        {/* Left Section */}
                        <div className="flex items-center gap-4">
                            {/* Logos */}
                            <div className="flex items-center gap-3">
                                <img src="/images/logos/Deped.png" alt="DepEd Logo" className="h-10 w-auto" />
                                <img src="/images/logos/eulap.png" alt="eulap Logo" className="h-10 w-auto" />
                            </div>

                            {/* Divider */}
                            <div className="h-12 w-px bg-gray-300"></div>

                            {/* Title and Info */}
                            <div className="flex flex-col">
                                <h1 className="text-2xl font-bold text-gray-900">View Score</h1>
                                <p className="text-xs text-gray-500">Score Review & Analysis</p>
                            </div>
                        </div>

                        {/* Right Section */}
                        <div className="flex items-center gap-4">
                            {/* Event Info */}
                            <div className="hidden text-right sm:block">
                                <p className="text-sm text-gray-600">11th Division Research Congress</p>
                                <div className="mt-1 flex items-center justify-end gap-1">
                                    <Star className="h-3 w-3 text-blue-600" />
                                    <span className="text-xs text-gray-600">Official Partnership</span>
                                </div>
                            </div>

                            {/* Back Button */}
                            <Button asChild variant="outline" size="sm">
                                <a href="/judge">
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Back to Dashboard
                                </a>
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
                <div className="space-y-6">
                    {/* Presentation Info */}
                    <Card className="bg-white shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-xl">Presentation Details</CardTitle>
                            <CardDescription>Review the presentation you scored</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div>
                                    <h3 className="font-semibold text-gray-900">{presentation.title}</h3>
                                    <p className="text-sm text-gray-600">
                                        {presentation.presenter_name} • {presentation.municipality}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <Badge variant="secondary">{presentation.theme.category.name}</Badge>
                                    <p className="mt-1 text-sm text-gray-600">{presentation.theme.name}</p>
                                </div>
                            </div>
                            <div>
                                <h4 className="mb-2 font-medium text-gray-900">Abstract</h4>
                                <p className="text-sm text-gray-700">{presentation.abstract}</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Score Summary */}
                    <Card className="bg-white shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-xl">Score Summary</CardTitle>
                            <CardDescription>Your overall assessment of the presentation</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-blue-600">{judgeScore.total_score}</div>
                                    <p className="text-sm text-gray-600">Total Score</p>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-gray-600">{calculateTotalMaxPoints()}</div>
                                    <p className="text-sm text-gray-600">Maximum Possible</p>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-green-600">{getScorePercentage()}%</div>
                                    <p className="text-sm text-gray-600">Score Percentage</p>
                                </div>
                            </div>

                            <div className="mt-6 flex items-center justify-center">
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                    <span className="text-sm font-medium text-green-600">Score Submitted</span>
                                </div>
                            </div>

                            <div className="mt-4 text-center">
                                <p className="text-sm text-gray-600">
                                    Submitted on {new Date(judgeScore.submitted_at).toLocaleDateString()} at{' '}
                                    {new Date(judgeScore.submitted_at).toLocaleTimeString()}
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Detailed Scores */}
                    <Card className="bg-white shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-xl">Detailed Scores</CardTitle>
                            <CardDescription>Breakdown of your scores for each criterion</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {judgeScore.score_details.map((detail, index) => (
                                    <div key={index} className="rounded-lg border p-4">
                                        <div className="mb-3 flex items-start justify-between">
                                            <div className="flex-1">
                                                <h3 className="font-semibold text-gray-900">{detail.criterion_name}</h3>
                                            </div>
                                            <div className="ml-4 text-right">
                                                <div className="text-sm font-medium text-gray-700">Max: {detail.max_points} pts</div>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <Badge className={getRatingColor(detail.rating)}>{getRatingLabel(detail.rating)}</Badge>
                                                <span className="text-sm text-gray-600">{detail.points_earned} points earned</span>
                                            </div>

                                            <div className="text-right">
                                                <div className="text-lg font-bold text-blue-600">
                                                    {detail.points_earned}/{detail.max_points}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Comments */}
                    {judgeScore.comments && (
                        <Card className="bg-white shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-xl">Your Comments</CardTitle>
                                <CardDescription>Feedback and comments you provided</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="rounded-lg bg-gray-50 p-4">
                                    <p className="max-w-full overflow-hidden break-words whitespace-pre-wrap text-gray-700">{judgeScore.comments}</p>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Action Buttons */}
                    <Card className="bg-white shadow-sm">
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-center">
                                <Button asChild variant="outline">
                                    <a href="/judge">
                                        <ArrowLeft className="mr-2 h-4 w-4" />
                                        Back to Dashboard
                                    </a>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </main>

            {/* Footer */}
            <footer className="border-t bg-white py-4">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
                        <div className="flex items-center gap-3">
                            <img src="/images/logos/Deped.png" alt="DepEd Logo" className="h-6 w-auto" />
                            <img src="/images/logos/eulap.png" alt="eulap Logo" className="h-6 w-auto" />
                        </div>
                        <div className="text-center sm:text-right">
                            <p className="text-xs text-gray-500">© 2025 11th Division Research Congress. All rights reserved.</p>
                            <p className="text-xs text-gray-400">Department of Education • eulap Digital Corporation Partnership</p>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
