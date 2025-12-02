import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Progress } from '@/components/ui/progress';
import { Head, router, usePage } from '@inertiajs/react';
import { BookOpen, CheckCircle, ChevronDown, ChevronUp, Clock, Eye, LogOut, Save, Star, Target, Users } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Presentation {
    id: number;
    title: string;
    presenter_name: string;
    municipality: string;
    judge_score?: {
        id: number;
        total_score: number;
        submitted_at: string;
    };
    has_draft?: boolean;
    draft_age?: string;
}

interface Theme {
    id: number;
    name: string;
    category: {
        name: string;
    };
    presentations: Presentation[];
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
    assignedThemes: Theme[];
    totalPresentations: number;
    scoredPresentations: number;
    progressPercentage: number;
    [key: string]: any;
}

export default function JudgeDashboard() {
    const { auth, assignedThemes, totalPresentations, scoredPresentations, progressPercentage } = usePage<PageProps>().props;
    const user = auth.user;
    const [isInstructionsOpen, setIsInstructionsOpen] = useState(false);
    const [localDrafts, setLocalDrafts] = useState<any[]>([]);

    // Check for localStorage drafts on component mount
    useEffect(() => {
        const checkLocalDrafts = () => {
            const drafts: any[] = [];

            // Check all localStorage keys for judge drafts
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && key.startsWith('judge_draft_')) {
                    try {
                        const draftData = JSON.parse(localStorage.getItem(key) || '{}');
                        if (draftData.presentation_id) {
                            drafts.push({
                                presentation: {
                                    id: draftData.presentation_id,
                                },
                                age: new Date(draftData.last_saved_at).toLocaleString(),
                            });
                        }
                    } catch (error) {
                        console.error('Failed to parse localStorage draft:', error);
                    }
                }
            }

            setLocalDrafts(drafts);
        };

        checkLocalDrafts();
    }, []);

    const handleLogout = () => {
        router.post('/logout');
    };

    // Get category name from the first theme (assuming all themes are from the same category)
    const category = assignedThemes.length > 0 ? assignedThemes[0].category.name : 'Presentations';

    return (
        <div className="min-h-screen bg-gray-50">
            <Head title="Judge Dashboard" />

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
                                <h1 className="text-2xl font-bold text-gray-900">Adjudicator</h1>
                                <p className="text-xs text-gray-500">Welcome back, {user?.name}</p>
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

                            {/* Logout Button */}
                            <Button onClick={handleLogout} variant="outline" size="sm">
                                <LogOut className="mr-2 h-4 w-4" />
                                Logout
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                {/* Stats Overview */}
                <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Card className="bg-white shadow-sm">
                        <CardContent className="p-6">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                                    <Target className="h-5 w-5 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Total Presentations</p>
                                    <p className="text-2xl font-bold text-gray-900">{totalPresentations}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-white shadow-sm">
                        <CardContent className="p-6">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
                                    <CheckCircle className="h-5 w-5 text-green-600" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Scored</p>
                                    <p className="text-2xl font-bold text-gray-900">{scoredPresentations}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-white shadow-sm">
                        <CardContent className="p-6">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100">
                                    <Clock className="h-5 w-5 text-orange-600" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Pending</p>
                                    <p className="text-2xl font-bold text-gray-900">{totalPresentations - scoredPresentations}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-white shadow-sm">
                        <CardContent className="p-6">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100">
                                    <Users className="h-5 w-5 text-purple-600" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Themes Assigned</p>
                                    <p className="text-2xl font-bold text-gray-900">{assignedThemes.length}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Progress Bar */}
                <Card className="mb-8 bg-white shadow-sm">
                    <CardContent className="px-6 py-2">
                        <div className="mb-3 flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-gray-900">Scoring Progress</h3>
                            <span className="text-sm text-gray-600">{progressPercentage}% complete</span>
                        </div>
                        <Progress value={progressPercentage} className="h-3" />
                        <div className="mt-2 text-sm text-gray-600">
                            {scoredPresentations} of {totalPresentations} presentations scored
                        </div>
                    </CardContent>
                </Card>

                {/* Collapsible Instructions and Guidelines */}
                <Collapsible open={isInstructionsOpen} onOpenChange={setIsInstructionsOpen} className="mb-8">
                    <Card className="border-blue-200 bg-blue-50 shadow-sm">
                        <CollapsibleTrigger asChild>
                            <CardHeader className="cursor-pointer transition-colors hover:bg-blue-100">
                                <div className="flex items-center justify-between">
                                    <CardTitle className="flex items-center gap-2 text-lg text-blue-900">
                                        <BookOpen className="h-5 w-5" />
                                        Scoring Instructions & Guidelines
                                    </CardTitle>
                                    {isInstructionsOpen ? (
                                        <ChevronUp className="h-5 w-5 text-blue-600" />
                                    ) : (
                                        <ChevronDown className="h-5 w-5 text-blue-600" />
                                    )}
                                </div>
                                <CardDescription className="text-blue-700">
                                    Important information to help you score presentations effectively
                                </CardDescription>
                            </CardHeader>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    {/* How to Score */}
                                    <div className="space-y-3">
                                        <h4 className="font-semibold text-blue-900">📋 How to Score Presentations</h4>
                                        <ul className="space-y-2 text-sm text-blue-800">
                                            <li className="flex items-start gap-2">
                                                <span className="font-medium text-blue-600">1.</span>
                                                <span>Click "Score Now" on any pending presentation</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <span className="font-medium text-blue-600">2.</span>
                                                <span>Review the presentation details and abstract</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <span className="font-medium text-blue-600">3.</span>
                                                <span>Rate each criterion using the dropdown (Excellent/Good/Fair)</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <span className="font-medium text-blue-600">4.</span>
                                                <span>Add constructive comments and feedback</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <span className="font-medium text-blue-600">5.</span>
                                                <span>Submit your score - you cannot modify it after submission</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <span className="font-medium text-blue-600">6.</span>
                                                <span>Your work is auto-saved to your browser every 10 seconds</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <span className="font-medium text-blue-600">7.</span>
                                                <span>After submission, you can view your score but cannot modify it</span>
                                            </li>
                                        </ul>
                                    </div>

                                    {/* Rating System */}
                                    <div className="space-y-3">
                                        <h4 className="font-semibold text-blue-900">⭐ Rating System</h4>
                                        <div className="space-y-2 text-sm text-blue-800">
                                            <div className="flex items-center gap-2">
                                                <Badge className="border-green-300 bg-green-100 text-green-800">Excellent</Badge>
                                                <span>Highest points (90-100% of max points)</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Badge className="border-blue-300 bg-blue-100 text-blue-800">Good</Badge>
                                                <span>Good performance (80-89% of max points)</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Badge className="border-orange-300 bg-orange-100 text-orange-800">Fair</Badge>
                                                <span>Acceptable performance (60-79% of max points)</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Important Notes */}
                                <div className="border-t border-blue-200 pt-4">
                                    <h4 className="mb-3 font-semibold text-blue-900">⚠️ Important Notes</h4>
                                    <div className="grid grid-cols-1 gap-4 text-sm text-blue-800 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <div className="flex items-start gap-2">
                                                <span className="font-bold text-red-500">•</span>
                                                <span>You can only score each presentation once</span>
                                            </div>
                                            <div className="flex items-start gap-2">
                                                <span className="font-bold text-red-500">•</span>
                                                <span>Scores cannot be modified after submission</span>
                                            </div>
                                            <div className="flex items-start gap-2">
                                                <span className="font-bold text-red-500">•</span>
                                                <span>You can only score presentations in your assigned themes</span>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex items-start gap-2">
                                                <span className="font-bold text-green-500">•</span>
                                                <span>Provide constructive and specific feedback</span>
                                            </div>
                                            <div className="flex items-start gap-2">
                                                <span className="font-bold text-green-500">•</span>
                                                <span>Be objective and fair in your assessment</span>
                                            </div>
                                            <div className="flex items-start gap-2">
                                                <span className="font-bold text-green-500">•</span>
                                                <span>Your work is automatically saved to your browser</span>
                                            </div>
                                            <div className="flex items-start gap-2">
                                                <span className="font-bold text-green-500">•</span>
                                                <span>You can view your submitted scores anytime</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Category-Specific Criteria */}
                                <div className="border-t border-blue-200 pt-4">
                                    <h4 className="mb-3 font-semibold text-blue-900">📊 Scoring Criteria for {category}</h4>
                                    <div className="text-sm text-blue-800">
                                        {category === 'Oral Presentations' ? (
                                            <div className="space-y-2">
                                                <p>
                                                    <strong>Oral Presentations</strong> are scored on 12 criteria including:
                                                </p>
                                                <ul className="ml-4 list-inside list-disc space-y-1">
                                                    <li>Delivery (10 points)</li>
                                                    <li>Logical Presentation (5 points)</li>
                                                    <li>Title (5 points)</li>
                                                    <li>Context & Rationale (10 points)</li>
                                                    <li>Research Questions/Objectives (10 points)</li>
                                                    <li>Intervention/Innovation/Strategy (10 points)</li>
                                                    <li>Methodology (10 points)</li>
                                                    <li>Discussion of Results (15 points)</li>
                                                    <li>Summary of Findings/Conclusion & Recommendation (10 points)</li>
                                                    <li>Scientific Content (5 points)</li>
                                                    <li>References (5 points)</li>
                                                    <li>Writing Mechanics (5 points)</li>
                                                </ul>
                                                <p className="mt-2">
                                                    <strong>Total Maximum Score: 100 points</strong>
                                                </p>
                                            </div>
                                        ) : (
                                            <div className="space-y-2">
                                                <p>
                                                    <strong>Poster Presentations</strong> are scored on 13 criteria including:
                                                </p>
                                                <ul className="ml-4 list-inside list-disc space-y-1">
                                                    <li>First Impression (5 points)</li>
                                                    <li>Layout (10 points)</li>
                                                    <li>Writing Mechanics (5 points)</li>
                                                    <li>Title (5 points)</li>
                                                    <li>Abstract (5 points)</li>
                                                    <li>Context & Rationale (10 points)</li>
                                                    <li>Research Questions/Objectives (5 points)</li>
                                                    <li>Intervention, Innovation & Strategy (10 points)</li>
                                                    <li>Methodology (10 points)</li>
                                                    <li>Discussion of Results (15 points)</li>
                                                    <li>Reflection/Conclusion & Recommendation (10 points)</li>
                                                    <li>Scientific Content (5 points)</li>
                                                    <li>References (5 points)</li>
                                                </ul>
                                                <p className="mt-2">
                                                    <strong>Total Maximum Score: 100 points</strong>
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </CollapsibleContent>
                    </Card>
                </Collapsible>

                {/* Assigned Themes */}
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900">Your Assigned Themes</h2>
                    {assignedThemes.map((theme) => (
                        <Card key={theme.id} className="bg-white shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-lg">{theme.name}</CardTitle>
                                <CardDescription>{theme.category.name}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {theme.presentations.map((presentation) => {
                                        const hasDraft = localDrafts.some((draft) => draft.presentation.id === presentation.id);
                                        const draft = localDrafts.find((draft) => draft.presentation.id === presentation.id);
                                        const isScored = !!presentation.judge_score;

                                        return (
                                            <div
                                                key={presentation.id}
                                                className={`flex items-center justify-between rounded-lg border p-4 transition-colors ${
                                                    isScored ? 'border-green-200 bg-green-50 shadow-sm' : 'border-gray-200 bg-white'
                                                }`}
                                            >
                                                <div className="flex-1">
                                                    <h3 className={`font-semibold ${isScored ? 'text-green-900' : 'text-gray-900'}`}>
                                                        {presentation.title}
                                                    </h3>
                                                    <p className={`text-sm ${isScored ? 'text-green-700' : 'text-gray-600'}`}>
                                                        {presentation.presenter_name} • {presentation.municipality}
                                                    </p>
                                                    <div className="mt-2 flex items-center gap-2">
                                                        {presentation.judge_score ? (
                                                            <Badge className="border-green-300 bg-green-100 text-green-800">
                                                                <CheckCircle className="mr-1 h-3 w-3" />
                                                                Scored
                                                            </Badge>
                                                        ) : hasDraft ? (
                                                            <Badge className="border-blue-300 bg-blue-100 text-blue-800">
                                                                <Save className="mr-1 h-3 w-3" />
                                                                Draft Available
                                                            </Badge>
                                                        ) : (
                                                            <Badge className="border-orange-300 bg-orange-100 text-orange-800">
                                                                <Clock className="mr-1 h-3 w-3" />
                                                                Pending
                                                            </Badge>
                                                        )}
                                                        {hasDraft && draft && <span className="text-xs text-gray-500">Last saved {draft.age}</span>}
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    {presentation.judge_score ? (
                                                        <div className="flex items-center gap-3">
                                                            <div className="text-right">
                                                                <div className={`text-lg font-bold ${isScored ? 'text-green-700' : 'text-gray-900'}`}>
                                                                    {presentation.judge_score.total_score}/100
                                                                </div>
                                                                <div className={`text-xs ${isScored ? 'text-green-600' : 'text-gray-500'}`}>
                                                                    Final Score
                                                                </div>
                                                            </div>
                                                            <Button asChild size="sm" variant="outline">
                                                                <a href={`/judge/presentations/${presentation.id}/view-score`}>
                                                                    <Eye className="mr-1 h-3 w-3" />
                                                                    View Score
                                                                </a>
                                                            </Button>
                                                        </div>
                                                    ) : (
                                                        <Button asChild size="sm" variant={hasDraft ? 'outline' : 'default'}>
                                                            <a href={`/judge/presentations/${presentation.id}/score`}>
                                                                {hasDraft ? 'Continue' : 'Score Now'}
                                                            </a>
                                                        </Button>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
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
