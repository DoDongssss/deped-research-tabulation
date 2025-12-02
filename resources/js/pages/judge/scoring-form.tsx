import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { Head, usePage } from '@inertiajs/react';
import { AlertCircle, ArrowLeft, CheckCircle, Clock, Save, Star, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';

interface Criterion {
    id: number;
    name: string;
    description: string;
    max_points: number;
    excellent_points: number;
    good_points: number;
    fair_points: number;
    order: number;
}

interface Presentation {
    id: number;
    title: string;
    abstract: string;
    presenter_name: string;
    municipality: string;
    theme: {
        name: string;
        category: {
            name: string;
        };
    };
}

interface Draft {
    scores: Record<number, string>;
    comments: string;
    last_saved_at: string;
    age: string;
}

interface LocalStorageDraft {
    scores: Record<number, string>;
    comments: string;
    last_saved_at: string;
    presentation_id: number;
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
    criteria: Criterion[];
    scoringOptions: Record<string, string>;
    draft: Draft | null;
    [key: string]: any;
}

export default function ScoringForm() {
    const { auth, presentation, criteria, scoringOptions, draft } = usePage<PageProps>().props;
    const user = auth.user;

    // Load initial data from localStorage or server draft
    const loadInitialData = (): { scores: Record<number, string>; comments: string } => {
        const localStorageKey = `judge_draft_${presentation.id}`;
        const localStorageData = localStorage.getItem(localStorageKey);

        if (localStorageData) {
            try {
                const parsed: LocalStorageDraft = JSON.parse(localStorageData);
                return {
                    scores: parsed.scores || {},
                    comments: parsed.comments || '',
                };
            } catch (error) {
                console.error('Failed to parse localStorage data:', error);
            }
        }

        // Fallback to server draft if available
        return {
            scores: draft?.scores || {},
            comments: draft?.comments || '',
        };
    };

    const [scores, setScores] = useState<Record<number, string>>(loadInitialData().scores);
    const [comments, setComments] = useState(loadInitialData().comments);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [lastSaved, setLastSaved] = useState<string | null>(null);
    const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [showSuccessDialog, setShowSuccessDialog] = useState(false);
    const [showConfirmDialog, setShowConfirmDialog] = useState(false);
    const [showErrorDialog, setShowErrorDialog] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    // Save draft to localStorage
    const saveDraftToLocalStorage = useCallback(() => {
        if (isSubmitting) return;

        // Check if there are actual changes to save
        const hasChanges = Object.keys(scores).length > 0 || comments.trim().length > 0;
        if (!hasChanges) return;

        const localStorageKey = `judge_draft_${presentation.id}`;
        const draftData: LocalStorageDraft = {
            scores,
            comments,
            last_saved_at: new Date().toISOString(),
            presentation_id: presentation.id,
        };

        try {
            localStorage.setItem(localStorageKey, JSON.stringify(draftData));
            setLastSaved(draftData.last_saved_at);
            setHasUnsavedChanges(false);
            console.log('Draft saved to localStorage:', draftData);
        } catch (error) {
            console.error('Failed to save draft to localStorage:', error);
        }
    }, [scores, comments, isSubmitting, presentation.id]);

    // Auto-save to localStorage every 10 seconds
    useEffect(() => {
        const interval = setInterval(saveDraftToLocalStorage, 10000); // 10 seconds
        return () => clearInterval(interval);
    }, [saveDraftToLocalStorage]);

    // Track changes and trigger immediate save when scores change
    useEffect(() => {
        const hasChanges = Object.keys(scores).length > 0 || comments.trim().length > 0;
        setHasUnsavedChanges(hasChanges);

        // Save immediately when scores change (not just comments)
        if (Object.keys(scores).length > 0) {
            setIsSaving(true);
            const localStorageKey = `judge_draft_${presentation.id}`;
            const draftData: LocalStorageDraft = {
                scores,
                comments,
                last_saved_at: new Date().toISOString(),
                presentation_id: presentation.id,
            };

            try {
                localStorage.setItem(localStorageKey, JSON.stringify(draftData));
                setLastSaved(draftData.last_saved_at);
            } catch (error) {
                console.error('Failed to save score change:', error);
            } finally {
                setIsSaving(false);
            }
        }
    }, [scores, comments, presentation.id]);

    const handleScoreChange = (criterionId: number, rating: string) => {
        setScores((prev) => ({
            ...prev,
            [criterionId]: rating,
        }));
    };

    const isFormComplete = () => {
        return criteria.every((criterion) => scores[criterion.id]) && comments.trim().length > 0;
    };

    const handleSubmit = () => {
        if (!isFormComplete()) {
            alert('Please complete all criteria and add comments before submitting.');
            return;
        }

        // Show confirmation dialog first
        setShowConfirmDialog(true);
    };

    const confirmSubmit = () => {
        setShowConfirmDialog(false);
        setIsSubmitting(true);

        // Get CSRF token from meta tag
        const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
        if (!csrfToken) {
            alert('CSRF token not found. Please refresh the page and try again.');
            setIsSubmitting(false);
            return;
        }

        // Create FormData for proper Laravel request handling
        const formData = new FormData();
        formData.append('_token', csrfToken);

        // Add scores as individual form fields
        Object.entries(scores).forEach(([criterionId, rating]) => {
            formData.append(`scores[${criterionId}]`, rating);
        });

        // Add comments
        formData.append('comments', comments);

        // Debug: Log the data being sent
        console.log('CSRF Token:', csrfToken);
        console.log('Scores:', scores);
        console.log('Comments:', comments);

        // Submit the score using fetch
        fetch(`/judge/presentations/${presentation.id}/score`, {
            method: 'POST',
            headers: {
                'X-CSRF-TOKEN': csrfToken,
                Accept: 'application/json',
            },
            body: formData,
        })
            .then((response) => {
                console.log('Response status:', response.status);
                console.log('Response headers:', response.headers);

                if (!response.ok) {
                    if (response.status === 419) {
                        throw new Error('CSRF token mismatch. Please refresh the page and try again.');
                    }
                    if (response.status === 422) {
                        return response.json().then((data) => {
                            throw new Error(data.message || 'Validation failed. Please check your input.');
                        });
                    }
                    if (response.status === 500) {
                        return response.json().then((data) => {
                            throw new Error(data.message || 'Server error. Please try again later.');
                        });
                    }
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then((data) => {
                console.log('Success response:', data);
                if (data.success) {
                    // Clear localStorage draft after successful submission
                    const localStorageKey = `judge_draft_${presentation.id}`;
                    localStorage.removeItem(localStorageKey);
                    // Show success dialog
                    setShowSuccessDialog(true);
                } else {
                    console.error('Error submitting score:', data);
                    const errorMessage = data.message || 'Failed to submit score. Please try again.';
                    setErrorMessage(errorMessage);
                    setShowErrorDialog(true);
                }
            })
            .catch((error) => {
                console.error('Error submitting score:', error);
                console.error('Error details:', {
                    message: error.message,
                    stack: error.stack,
                    scores: scores,
                    comments: comments,
                    presentationId: presentation.id,
                });

                // Handle validation errors specifically
                if (error.message.includes('Validation failed')) {
                    setErrorMessage('Please check your input. Comments cannot exceed 2000 characters.');
                } else {
                    setErrorMessage(`Network error: ${error.message}. Please check your connection and try again.`);
                }
                setShowErrorDialog(true);
            })
            .finally(() => {
                setIsSubmitting(false);
            });
    };

    const calculateProgress = () => {
        const completedCriteria = criteria.filter((criterion) => scores[criterion.id]).length;
        const completedComments = comments.trim().length > 0 ? 1 : 0;
        const totalItems = criteria.length + 1; // criteria + comments
        const completedItems = completedCriteria + completedComments;

        return Math.round((completedItems / totalItems) * 100);
    };

    const progressPercentage = calculateProgress();

    return (
        <div className="min-h-screen bg-gray-50">
            <Head title="Scoring Form" />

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
                                <h1 className="text-2xl font-bold text-gray-900">Scoring Form</h1>
                                <p className="text-xs text-gray-500">Judge Scoring Interface</p>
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
                            <CardTitle className="text-xl">{presentation.title}</CardTitle>
                            <CardDescription>
                                {presentation.presenter_name} • {presentation.municipality}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="mb-4">
                                <h4 className="mb-2 font-medium text-gray-900">Abstract</h4>
                                <p className="text-sm text-gray-700">{presentation.abstract}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <Badge variant="secondary">{presentation.theme.category.name}</Badge>
                                <span className="text-sm text-gray-600">{presentation.theme.name}</span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Draft Notice */}
                    {lastSaved && (
                        <Card className="border-blue-200 bg-blue-50 shadow-sm">
                            <CardContent className="p-4">
                                <div className="flex items-center gap-3">
                                    <Clock className="h-5 w-5 text-blue-600" />
                                    <div>
                                        <p className="font-medium text-blue-900">Draft Available</p>
                                        <p className="text-sm text-blue-700">
                                            Your work is automatically saved to your browser. You can continue from where you left off.
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Scoring Progress */}
                    <Card className="bg-white shadow-sm">
                        <CardContent className="p-6">
                            <div className="mb-3 flex items-center justify-between">
                                <h3 className="text-lg font-semibold text-gray-900">Scoring Progress</h3>
                                <span className="text-sm text-gray-600">{progressPercentage}% complete</span>
                            </div>
                            <Progress value={progressPercentage} className="h-3" />
                            <div className="mt-2 flex items-center justify-between text-sm text-gray-600">
                                <span>Complete all criteria and add comments</span>
                                {isSaving ? (
                                    <span className="flex items-center gap-1 text-blue-600">
                                        <div className="h-3 w-3 animate-spin rounded-full border-2 border-blue-600 border-t-transparent"></div>
                                        Saving...
                                    </span>
                                ) : lastSaved ? (
                                    <span className="flex items-center gap-1 text-green-600">
                                        <Save className="h-3 w-3" />
                                        Auto-saved to browser
                                    </span>
                                ) : null}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Scoring Criteria */}
                    <Card className="bg-white shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-xl">Scoring Criteria</CardTitle>
                            <CardDescription>Rate each criterion using the buttons below</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-6">
                                {criteria.map((criterion) => (
                                    <div key={criterion.id} className="rounded-lg border p-4">
                                        <div className="mb-3">
                                            <h3 className="font-semibold text-gray-900">{criterion.name}</h3>
                                            <p className="text-sm text-gray-600">{criterion.description}</p>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                {/* New Button-based Rating System */}
                                                <div className="flex gap-2">
                                                    <Button
                                                        type="button"
                                                        variant={scores[criterion.id] === 'excellent' ? 'default' : 'outline'}
                                                        size="sm"
                                                        onClick={() => handleScoreChange(criterion.id, 'excellent')}
                                                        className={scores[criterion.id] === 'excellent' ? 'bg-green-600 hover:bg-green-700' : ''}
                                                    >
                                                        Excellent ({criterion.excellent_points} pts)
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        variant={scores[criterion.id] === 'good' ? 'default' : 'outline'}
                                                        size="sm"
                                                        onClick={() => handleScoreChange(criterion.id, 'good')}
                                                        className={scores[criterion.id] === 'good' ? 'bg-blue-600 hover:bg-blue-700' : ''}
                                                    >
                                                        Good ({criterion.good_points} pts)
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        variant={scores[criterion.id] === 'fair' ? 'default' : 'outline'}
                                                        size="sm"
                                                        onClick={() => handleScoreChange(criterion.id, 'fair')}
                                                        className={scores[criterion.id] === 'fair' ? 'bg-orange-600 hover:bg-orange-700' : ''}
                                                    >
                                                        Fair ({criterion.fair_points} pts)
                                                    </Button>
                                                </div>

                                                {/* Commented out dropdown for future use */}
                                                {/*
                                                <Select
                                                    value={scores[criterion.id] || ''}
                                                    onValueChange={(value) => handleScoreChange(criterion.id, value)}
                                                >
                                                    <SelectTrigger className={`w-48 ${scores[criterion.id] ? 'font-medium text-green-600' : ''}`}>
                                                        <SelectValue placeholder="Select rating" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem
                                                            value="excellent"
                                                            className={scores[criterion.id] === 'excellent' ? 'font-medium text-green-600' : ''}
                                                        >
                                                            Excellent ({criterion.excellent_points} pts)
                                                        </SelectItem>
                                                        <SelectItem
                                                            value="good"
                                                            className={scores[criterion.id] === 'good' ? 'font-medium text-green-600' : ''}
                                                        >
                                                            Good ({criterion.good_points} pts)
                                                        </SelectItem>
                                                        <SelectItem
                                                            value="fair"
                                                            className={scores[criterion.id] === 'fair' ? 'font-medium text-green-600' : ''}
                                                        >
                                                            Fair ({criterion.fair_points} pts)
                                                        </SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                */}
                                            </div>
                                            <div className="text-right">
                                                <div className="text-sm font-medium text-gray-700">Max: {criterion.max_points} pts</div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Comments */}
                    <Card className="bg-white shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-xl">Comments</CardTitle>
                            <CardDescription>Provide constructive feedback and comments about the presentation</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <Textarea
                                    placeholder="Enter your comments and feedback here..."
                                    value={comments}
                                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setComments(e.target.value)}
                                    className="min-h-[120px]"
                                    maxLength={2000}
                                />
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">{comments.length}/2000 characters</span>
                                    {comments.length > 1800 && (
                                        <span className={`font-medium ${comments.length > 2000 ? 'text-red-600' : 'text-orange-600'}`}>
                                            {comments.length > 2000 ? 'Character limit exceeded!' : 'Approaching limit'}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Submit Section */}
                    <Card className={`bg-white shadow-sm ${isFormComplete() ? 'border-green-200 bg-green-50' : ''}`}>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    {isFormComplete() ? (
                                        <div className="flex items-center gap-2 text-green-600">
                                            <CheckCircle className="h-5 w-5" />
                                            <span className="font-medium">Ready to submit</span>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-2 text-orange-600">
                                            <AlertCircle className="h-5 w-5" />
                                            <span className="font-medium">Complete all fields to submit</span>
                                        </div>
                                    )}
                                </div>
                                <Button
                                    onClick={handleSubmit}
                                    disabled={!isFormComplete() || isSubmitting}
                                    className={`flex items-center gap-2 ${isFormComplete() ? 'bg-green-600 hover:bg-green-700' : ''}`}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                                            Submitting...
                                        </>
                                    ) : (
                                        <>
                                            <Save className="h-4 w-4" />
                                            Submit Score
                                        </>
                                    )}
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

            {/* Confirmation Dialog */}
            <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle className="flex items-center gap-2 text-orange-600">
                            <AlertCircle className="h-5 w-5" />
                            Confirm Score Submission
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to submit your score for "{presentation.title}"? Once submitted, you cannot modify your score.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <Button onClick={() => setShowConfirmDialog(false)} variant="outline">
                            Cancel
                        </Button>
                        <Button onClick={confirmSubmit} className="bg-orange-600 hover:bg-orange-700">
                            Submit Score
                        </Button>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            {/* Sweet Alert Success Toast */}
            {showSuccessDialog && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="relative mx-4 w-full max-w-md transform overflow-hidden rounded-lg bg-white p-6 text-left shadow-xl transition-all">
                        {/* Success Icon */}
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                            <CheckCircle className="h-8 w-8 text-green-600" />
                        </div>

                        {/* Title */}
                        <div className="mt-4 text-center">
                            <h3 className="text-lg font-medium text-gray-900">Score Submitted Successfully!</h3>
                            <p className="mt-2 text-sm text-gray-600">Your score for "{presentation.title}" has been submitted successfully.</p>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-6 flex gap-3">
                            <Button
                                onClick={() => {
                                    setShowSuccessDialog(false);
                                    window.location.href = `/judge/presentations/${presentation.id}/view-score`;
                                }}
                                variant="outline"
                                className="flex-1"
                            >
                                View My Score
                            </Button>
                            <Button
                                onClick={() => {
                                    setShowSuccessDialog(false);
                                    window.location.href = '/judge';
                                }}
                                className="flex-1 bg-green-600 hover:bg-green-700"
                            >
                                Back to Dashboard
                            </Button>
                        </div>

                        {/* Close Button */}
                        <button
                            onClick={() => {
                                setShowSuccessDialog(false);
                                window.location.href = '/judge';
                            }}
                            className="absolute top-4 right-4 rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            )}

            {/* Error Dialog */}
            {showErrorDialog && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="relative mx-4 w-full max-w-md transform overflow-hidden rounded-lg bg-white p-6 text-left shadow-xl transition-all">
                        {/* Error Icon */}
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                            <AlertCircle className="h-8 w-8 text-red-600" />
                        </div>

                        {/* Title */}
                        <div className="mt-4 text-center">
                            <h3 className="text-lg font-medium text-gray-900">Submission Error</h3>
                            <p className="mt-2 text-sm text-gray-600">{errorMessage}</p>
                        </div>

                        {/* Action Button */}
                        <div className="mt-6">
                            <Button onClick={() => setShowErrorDialog(false)} className="w-full bg-red-600 hover:bg-red-700">
                                Close
                            </Button>
                        </div>

                        {/* Close Button */}
                        <button
                            onClick={() => setShowErrorDialog(false)}
                            className="absolute top-4 right-4 rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
