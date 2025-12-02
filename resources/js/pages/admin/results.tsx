import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AdminLayout from '@/layouts/app/admin-layout';
import { Head, router, usePage } from '@inertiajs/react';
import axios from 'axios';
import { AlertCircle, Calculator, CheckCircle, Filter, Printer, Trophy } from 'lucide-react';
import { useState } from 'react';

const breadcrumbs = [
    {
        title: 'Dashboard',
        href: '/admin',
    },
    {
        title: 'Results',
        href: '/admin/results',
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

interface ThemeResult {
    id: number;
    name: string;
    category: {
        name: string;
    };
    presentations: Array<{
        id: number;
        title: string;
        presenter_name: string;
        municipality: string;
        final_score: number;
        rank: number;
    }>;
}

interface OverallResult {
    municipality: string;
    total_score: number;
    completed_representative_count: number;
    total_representative_count: number;
    percentage_score: number;
    rank: number;
    presentations: Array<{
        id: number;
        title: string;
        presenter_name: string;
        theme: {
            name: string;
            category: {
                name: string;
            };
        };
        average_score: number;
        rank_in_theme: number;
    }>;
}

interface PageProps {
    auth: {
        user: AuthUser | null;
    };
    themeResults: ThemeResult[];
    overallResults: OverallResult[];
    allThemes: Array<{
        id: number;
        name: string;
        category: {
            name: string;
        };
    }>;
    flash?: {
        success?: string;
        error?: string;
    };
    errors?: Record<string, string>;
    [key: string]: any;
}

export default function AdminResults() {
    const { themeResults, overallResults: rawOverallResults, allThemes, flash, errors } = usePage<PageProps>().props;

    // Convert overallResults from object to array if needed
    const overallResults: OverallResult[] = Array.isArray(rawOverallResults) ? rawOverallResults : Object.values(rawOverallResults || {});
    const [isCalculating, setIsCalculating] = useState(false);
    const [calculationMessage, setCalculationMessage] = useState<string | null>(null);
    const [calculationType, setCalculationType] = useState<'success' | 'error' | null>(null);
    const [showCalculationDialog, setShowCalculationDialog] = useState(false);
    const [calculationResults, setCalculationResults] = useState<{
        completed: Array<{ id: number; name: string; category: string }>;
        pending: Array<{ id: number; name: string; category: string; reason: string }>;
    }>({ completed: [], pending: [] });

    // Filter states
    const [searchTerm, setSearchTerm] = useState('');
    const [themeFilter, setThemeFilter] = useState('all');
    const [categoryFilter, setCategoryFilter] = useState('all');
    const [municipalityFilter, setMunicipalityFilter] = useState('all');
    const [rankFilter, setRankFilter] = useState('all');

    const handleDownloadPDF = async () => {
        try {
            const response = await axios.get('/admin/generate-overall-results-pdf', {
                responseType: 'blob',
            });

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'overall-results-report.pdf');
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('Error downloading PDF:', error);
        }
    };

    const handleViewPDF = async () => {
        try {
            const response = await axios.get('/admin/generate-overall-results-pdf', {
                responseType: 'blob',
            });

            // Create blob URL
            const blob = new Blob([response.data], { type: 'application/pdf' });
            const url = window.URL.createObjectURL(blob);

            // Try to open in new tab
            const newWindow = window.open(url, '_blank');

            // If window.open fails, try to download the file
            if (!newWindow || newWindow.closed) {
                const link = document.createElement('a');
                link.href = url;
                link.download = 'overall-results-report.pdf';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }

            // Clean up blob URL after a delay
            setTimeout(() => {
                window.URL.revokeObjectURL(url);
            }, 1000);
        } catch (error) {
            console.error('Error viewing PDF:', error);
            alert('Failed to view PDF. Please try again.');
        }
    };

    const handleViewWinnersPDF = async () => {
        try {
            const response = await axios.get('/admin/generate-winners-pdf', {
                responseType: 'blob',
            });

            // Create blob URL
            const blob = new Blob([response.data], { type: 'application/pdf' });
            const url = window.URL.createObjectURL(blob);

            // Try to open in new tab
            const newWindow = window.open(url, '_blank');

            // If window.open fails, try to download the file
            if (!newWindow || newWindow.closed) {
                const link = document.createElement('a');
                link.href = url;
                link.download = 'winners-announcement.pdf';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }

            // Clean up blob URL after a delay
            setTimeout(() => {
                window.URL.revokeObjectURL(url);
            }, 1000);
        } catch (error) {
            console.error('Error viewing winners PDF:', error);
            alert('Failed to view winners PDF. Please try again.');
        }
    };

    const handleViewThemePDF = async (themeId: number) => {
        try {
            console.log('Viewing theme PDF for theme ID:', themeId);
            const response = await axios.get(`/admin/themes/${themeId}/print-report`, {
                responseType: 'blob',
            });

            // Create blob URL
            const blob = new Blob([response.data], { type: 'application/pdf' });
            const url = window.URL.createObjectURL(blob);

            // Try to open in new tab
            const newWindow = window.open(url, '_blank');

            // If window.open fails, try to download the file
            if (!newWindow || newWindow.closed) {
                const link = document.createElement('a');
                link.href = url;
                link.download = `theme-${themeId}-report.pdf`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }

            // Clean up blob URL after a delay
            setTimeout(() => {
                window.URL.revokeObjectURL(url);
            }, 1000);
        } catch (error) {
            console.error('Error viewing theme PDF:', error);
            alert('Failed to view theme PDF. Please try again.');
        }
    };

    const handleViewCategoryPDF = async (category: string) => {
        try {
            console.log('Viewing category PDF for category:', category);
            const encodedCategory = encodeURIComponent(category);
            const response = await axios.get(`/admin/category/${encodedCategory}/print-report`, {
                responseType: 'blob',
            });

            // Create blob URL
            const blob = new Blob([response.data], { type: 'application/pdf' });
            const url = window.URL.createObjectURL(blob);

            // Try to open in new tab
            const newWindow = window.open(url, '_blank');

            // If window.open fails, try to download the file
            if (!newWindow || newWindow.closed) {
                const link = document.createElement('a');
                link.href = url;
                link.download = `${category.replace(/\s+/g, '-')}-category-report.pdf`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }

            // Clean up blob URL after a delay
            setTimeout(() => {
                window.URL.revokeObjectURL(url);
            }, 1000);
        } catch (error) {
            console.error('Error viewing category PDF:', error);
            alert('Failed to view category PDF. Please try again.');
        }
    };

    const handleCalculateResults = async () => {
        setIsCalculating(true);
        setCalculationMessage(null);
        setCalculationType(null);

        try {
            console.log('Starting calculation...');

            // First, get the calculation status for all themes
            const response = await axios.get('/admin/calculate-overall-rankings-status');
            const results = response.data;

            // Calculate overall rankings
            await router.post('/admin/calculate-overall-rankings');

            // Set the calculation results for the dialog
            setCalculationResults({
                completed: results.completed || [],
                pending: results.pending || [],
            });

            // Show the dialog
            setShowCalculationDialog(true);

            // Set success message
            setCalculationMessage('Results calculated successfully! Rankings have been updated.');
            setCalculationType('success');
            console.log('Calculation completed successfully');

            // Clear the success message after 5 seconds
            setTimeout(() => {
                setCalculationMessage(null);
                setCalculationType(null);
            }, 5000);
        } catch (error) {
            console.error('Error calculating results:', error);
            setCalculationMessage('Failed to calculate results. Please try again.');
            setCalculationType('error');

            // Clear the error message after 5 seconds
            setTimeout(() => {
                setCalculationMessage(null);
                setCalculationType(null);
            }, 5000);
        } finally {
            setIsCalculating(false);
        }
    };

    const handleCalculateThemeResults = async (themeId: number, themeName: string) => {
        setIsCalculating(true);
        setCalculationMessage(null);
        setCalculationType(null);

        try {
            console.log('Starting theme calculation for:', themeName);

            // First, get the calculation status for this specific theme
            const response = await axios.get(`/admin/themes/${themeId}/calculate-status`);
            const results = response.data;

            // Calculate theme results
            await router.post(`/admin/themes/${themeId}/calculate-results`);

            // Show the calculation results dialog
            setCalculationResults({
                completed: results.completed || [],
                pending: results.pending || [],
            });
            setShowCalculationDialog(true);

            // If we reach here, the calculation was successful
            setCalculationMessage(`Results calculated successfully for ${themeName}!`);
            setCalculationType('success');
            console.log('Theme calculation completed successfully');

            // Clear the success message after 5 seconds
            setTimeout(() => {
                setCalculationMessage(null);
                setCalculationType(null);
            }, 5000);
        } catch (error) {
            console.error('Error calculating theme results:', error);
            setCalculationMessage(`Failed to calculate results for ${themeName}. Please try again.`);
            setCalculationType('error');

            // Clear the error message after 5 seconds
            setTimeout(() => {
                setCalculationMessage(null);
                setCalculationType(null);
            }, 5000);
        } finally {
            setIsCalculating(false);
        }
    };

    const handleViewWinners = () => {
        router.get('/admin/winners');
    };

    const handleViewThemeWinnersPDF = async (themeId: number) => {
        try {
            console.log('Viewing theme winners PDF for theme ID:', themeId);
            const response = await axios.get(`/admin/themes/${themeId}/winners-pdf`, {
                responseType: 'blob',
            });

            // Create blob URL
            const blob = new Blob([response.data], { type: 'application/pdf' });
            const url = window.URL.createObjectURL(blob);

            // Try to open in new tab
            const newWindow = window.open(url, '_blank');

            // If window.open fails, try to download the file
            if (!newWindow || newWindow.closed) {
                const link = document.createElement('a');
                link.href = url;
                link.download = `theme-${themeId}-winners-announcement.pdf`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }

            // Clean up blob URL after a delay
            setTimeout(() => {
                window.URL.revokeObjectURL(url);
            }, 1000);
        } catch (error) {
            console.error('Error viewing theme winners PDF:', error);
            alert('Failed to view theme winners PDF. Please try again.');
        }
    };

    const handleViewTop3WinnersPDF = async () => {
        try {
            const response = await axios.get('/admin/generate-top3-winners-pdf', {
                responseType: 'blob',
            });

            // Create blob URL
            const blob = new Blob([response.data], { type: 'application/pdf' });
            const url = window.URL.createObjectURL(blob);

            // Try to open in new tab
            const newWindow = window.open(url, '_blank');

            // If window.open fails, try to download the file
            if (!newWindow || newWindow.closed) {
                const link = document.createElement('a');
                link.href = url;
                link.download = 'top3-winners.pdf';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }

            // Clean up blob URL after a delay
            setTimeout(() => {
                window.URL.revokeObjectURL(url);
            }, 1000);
        } catch (error) {
            console.error('Error viewing top 3 winners PDF:', error);
            alert('Failed to view top 3 winners PDF. Please try again.');
        }
    };

    const handleViewMunicipalitiesRankingPDF = async () => {
        try {
            const response = await axios.get('/admin/generate-municipalities-ranking-pdf', {
                responseType: 'blob',
            });

            // Create blob URL
            const blob = new Blob([response.data], { type: 'application/pdf' });
            const url = window.URL.createObjectURL(blob);

            // Try to open in new tab
            const newWindow = window.open(url, '_blank');

            // If window.open fails, try to download the file
            if (!newWindow || newWindow.closed) {
                const link = document.createElement('a');
                link.href = url;
                link.download = 'municipalities-ranking.pdf';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }

            // Clean up blob URL after a delay
            setTimeout(() => {
                window.URL.revokeObjectURL(url);
            }, 1000);
        } catch (error) {
            console.error('Error viewing municipalities ranking PDF:', error);
            alert('Failed to view municipalities ranking PDF. Please try again.');
        }
    };

    const handleViewJudgeScoresPDF = async (themeId: number) => {
        try {
            const response = await axios.get(`/admin/themes/${themeId}/judge-scores-pdf`, {
                responseType: 'blob',
            });

            // Create blob URL
            const blob = new Blob([response.data], { type: 'application/pdf' });
            const url = window.URL.createObjectURL(blob);

            // Try to open in new tab
            const newWindow = window.open(url, '_blank');

            // If window.open fails, try to download the file
            if (!newWindow || newWindow.closed) {
                const link = document.createElement('a');
                link.href = url;
                link.download = `judge-scores-theme-${themeId}.pdf`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }

            // Clean up blob URL after a delay
            setTimeout(() => {
                window.URL.revokeObjectURL(url);
            }, 1000);
        } catch (error) {
            console.error('Error viewing judge scores PDF:', error);
            alert('Failed to view judge scores PDF. Please try again.');
        }
    };

    const getUniqueThemes = () => {
        const uniqueThemes = new Set<string>();
        allThemes.forEach((theme) => uniqueThemes.add(theme.name));
        return Array.from(uniqueThemes).sort();
    };

    const getUniqueCategories = () => {
        const uniqueCategories = new Set<string>();
        allThemes.forEach((theme) => uniqueCategories.add(theme.category.name));
        return Array.from(uniqueCategories).sort();
    };

    const getUniqueMunicipalities = () => {
        const uniqueMunicipalities = new Set<string>();

        // Get municipalities from theme results
        themeResults.forEach((theme) => {
            theme.presentations.forEach((presentation) => {
                uniqueMunicipalities.add(presentation.municipality);
            });
        });

        // Get municipalities from overall results
        overallResults.forEach((result) => {
            uniqueMunicipalities.add(result.municipality);
        });

        const municipalities = Array.from(uniqueMunicipalities).sort();
        console.log('Available municipalities:', municipalities);
        return municipalities;
    };

    const filterThemeResults = () => {
        console.log('Filtering theme results with:', {
            searchTerm,
            themeFilter,
            categoryFilter,
            municipalityFilter,
            rankFilter,
        });

        return themeResults
            .filter((theme) => {
                const matchesSearch =
                    searchTerm === '' ||
                    theme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    theme.presentations.some(
                        (p) =>
                            p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            p.presenter_name.toLowerCase().includes(searchTerm.toLowerCase()),
                    );
                const matchesTheme = themeFilter === 'all' || theme.name === themeFilter;
                const matchesCategory = categoryFilter === 'all' || theme.category.name === categoryFilter;

                // Filter presentations within each theme based on municipality and rank
                const filteredPresentations = theme.presentations.filter((presentation) => {
                    const matchesMunicipality = municipalityFilter === 'all' || presentation.municipality === municipalityFilter;
                    const matchesRank =
                        rankFilter === 'all' ||
                        (rankFilter === 'top3' && presentation.rank <= 3) ||
                        (rankFilter === 'top5' && presentation.rank <= 5) ||
                        (rankFilter === 'top10' && presentation.rank <= 10);

                    return matchesMunicipality && matchesRank;
                });

                // Only include themes that have presentations after filtering
                return matchesSearch && matchesTheme && matchesCategory && filteredPresentations.length > 0;
            })
            .map((theme) => ({
                ...theme,
                presentations: theme.presentations.filter((presentation) => {
                    const matchesMunicipality = municipalityFilter === 'all' || presentation.municipality === municipalityFilter;
                    const matchesRank =
                        rankFilter === 'all' ||
                        (rankFilter === 'top3' && presentation.rank <= 3) ||
                        (rankFilter === 'top5' && presentation.rank <= 5) ||
                        (rankFilter === 'top10' && presentation.rank <= 10);

                    return matchesMunicipality && matchesRank;
                }),
            }));
    };

    const filterOverallResults = () => {
        console.log('Filtering overall results with:', {
            searchTerm,
            themeFilter,
            categoryFilter,
            municipalityFilter,
            rankFilter,
        });

        return overallResults.filter((municipalityResult) => {
            const matchesSearch =
                searchTerm === '' ||
                municipalityResult.municipality.toLowerCase().includes(searchTerm.toLowerCase()) ||
                municipalityResult.presentations.some(
                    (presentation) =>
                        presentation.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        presentation.presenter_name.toLowerCase().includes(searchTerm.toLowerCase()),
                );
            const matchesTheme =
                themeFilter === 'all' || municipalityResult.presentations.some((presentation) => presentation.theme.name === themeFilter);
            const matchesCategory =
                categoryFilter === 'all' ||
                municipalityResult.presentations.some((presentation) => presentation.theme.category.name === categoryFilter);
            const matchesMunicipality = municipalityFilter === 'all' || municipalityResult.municipality === municipalityFilter;
            const matchesRank =
                rankFilter === 'all' ||
                (rankFilter === 'top3' && municipalityResult.rank <= 3) ||
                (rankFilter === 'top5' && municipalityResult.rank <= 5) ||
                (rankFilter === 'top10' && municipalityResult.rank <= 10);
            return matchesSearch && matchesTheme && matchesCategory && matchesMunicipality && matchesRank;
        });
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

    const filteredThemeResults = filterThemeResults();
    const filteredOverallResults = filterOverallResults();

    return (
        <AdminLayout breadcrumbs={breadcrumbs}>
            <Head title="Results - Administrator" />

            {/* Header Actions */}
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Results & Rankings</h1>
                    <p className="text-muted-foreground">View and manage competition results</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    <Button onClick={handleCalculateResults} disabled={isCalculating}>
                        <Calculator className="mr-2 h-4 w-4" />
                        {isCalculating ? 'Calculating...' : 'Calculate Results'}
                    </Button>
                </div>
            </div>

            {/* Calculation Messages */}
            {(calculationMessage || flash?.success || flash?.error || errors?.error) && (
                <div className="mb-6">
                    {calculationMessage && (
                        <Alert className={calculationType === 'error' ? 'border-red-200 bg-red-50' : 'border-green-200 bg-green-50'}>
                            {calculationType === 'error' ? (
                                <AlertCircle className="h-4 w-4 text-red-600" />
                            ) : (
                                <CheckCircle className="h-4 w-4 text-green-600" />
                            )}
                            <AlertDescription className={calculationType === 'error' ? 'text-red-800' : 'text-green-800'}>
                                {calculationMessage}
                            </AlertDescription>
                        </Alert>
                    )}

                    {flash?.success && (
                        <Alert className="border-green-200 bg-green-50">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <AlertDescription className="text-green-800">{flash.success}</AlertDescription>
                        </Alert>
                    )}

                    {flash?.error && (
                        <Alert className="border-red-200 bg-red-50">
                            <AlertCircle className="h-4 w-4 text-red-600" />
                            <AlertDescription className="text-red-800">{flash.error}</AlertDescription>
                        </Alert>
                    )}

                    {errors?.error && (
                        <Alert className="border-red-200 bg-red-50">
                            <AlertCircle className="h-4 w-4 text-red-600" />
                            <AlertDescription className="text-red-800">{errors.error}</AlertDescription>
                        </Alert>
                    )}
                </div>
            )}

            {/* Filters */}
            <Card className="mb-6">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Filter className="h-5 w-5" />
                        Filters
                    </CardTitle>
                    <CardDescription>Filter results by various criteria</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-6">
                        <div className="space-y-2">
                            <Label htmlFor="search">Search</Label>
                            <Input
                                id="search"
                                placeholder="Search presentations..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="theme">Theme</Label>
                            <Select value={themeFilter} onValueChange={setThemeFilter}>
                                <SelectTrigger>
                                    <SelectValue placeholder="All themes" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All themes</SelectItem>
                                    {getUniqueThemes().map((theme) => (
                                        <SelectItem key={theme} value={theme}>
                                            {theme}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="category">Category</Label>
                            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                                <SelectTrigger>
                                    <SelectValue placeholder="All categories" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All categories</SelectItem>
                                    {getUniqueCategories().map((category) => (
                                        <SelectItem key={category} value={category}>
                                            {category}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="municipality">Municipality</Label>
                            <Select value={municipalityFilter} onValueChange={setMunicipalityFilter}>
                                <SelectTrigger>
                                    <SelectValue placeholder="All municipalities" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All municipalities</SelectItem>
                                    {getUniqueMunicipalities().map((municipality) => (
                                        <SelectItem key={municipality} value={municipality}>
                                            {municipality}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="rank">Rank</Label>
                            <Select value={rankFilter} onValueChange={setRankFilter}>
                                <SelectTrigger>
                                    <SelectValue placeholder="All ranks" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All ranks</SelectItem>
                                    <SelectItem value="top3">Top 3</SelectItem>
                                    <SelectItem value="top5">Top 5</SelectItem>
                                    <SelectItem value="top10">Top 10</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>&nbsp;</Label>
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setSearchTerm('');
                                    setThemeFilter('all');
                                    setCategoryFilter('all');
                                    setMunicipalityFilter('all');
                                    setRankFilter('all');
                                }}
                                className="w-full"
                            >
                                Clear Filters
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Results Tabs */}
            <Tabs defaultValue="theme" className="space-y-6">
                <TabsList>
                    <TabsTrigger value="theme">Theme Results</TabsTrigger>
                    <TabsTrigger value="overall">Overall Rankings</TabsTrigger>
                </TabsList>

                <TabsContent value="theme" className="space-y-6">
                    {filteredThemeResults.map((theme) => (
                        <Card key={theme.id}>
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle className="flex items-center gap-2">
                                            <Trophy className="h-5 w-5" />
                                            {theme.name}
                                        </CardTitle>
                                        <CardDescription>
                                            {theme.category.name} • {theme.presentations.length} presentations
                                        </CardDescription>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleCalculateThemeResults(theme.id, theme.name)}
                                            disabled={isCalculating}
                                        >
                                            <Calculator className="mr-2 h-4 w-4" />
                                            {isCalculating ? 'Calculating...' : 'Calculate Rankings'}
                                        </Button>
                                        <Button variant="outline" size="sm" onClick={() => handleViewThemeWinnersPDF(theme.id)}>
                                            <Printer className="mr-2 h-4 w-4" />
                                            View Winners PDF
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleViewJudgeScoresPDF(theme.id)}
                                            className="flex items-center gap-1"
                                        >
                                            <Printer className="h-3 w-3" />
                                            Judge Scores PDF
                                        </Button>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="overflow-x-auto">
                                    <table className="w-full border-collapse border border-gray-300">
                                        <thead>
                                            <tr className="bg-gray-100">
                                                <th className="border border-gray-300 px-3 py-2 text-left text-sm font-semibold">Rank</th>
                                                <th className="border border-gray-300 px-3 py-2 text-left text-sm font-semibold">Title</th>
                                                <th className="border border-gray-300 px-3 py-2 text-left text-sm font-semibold">Presenter</th>
                                                <th className="border border-gray-300 px-3 py-2 text-left text-sm font-semibold">Municipality</th>
                                                <th className="border border-gray-300 px-3 py-2 text-left text-sm font-semibold">Score</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {theme.presentations
                                                .sort((a, b) => a.rank - b.rank)
                                                .map((presentation) => (
                                                    <tr key={presentation.id} className="hover:bg-gray-50">
                                                        <td className="border border-gray-300 px-3 py-2 text-sm">
                                                            {getRankBadge(presentation.rank)}
                                                        </td>
                                                        <td className="border border-gray-300 px-3 py-2 text-sm font-medium">{presentation.title}</td>
                                                        <td className="border border-gray-300 px-3 py-2 text-sm">{presentation.presenter_name}</td>
                                                        <td className="border border-gray-300 px-3 py-2 text-sm text-muted-foreground">
                                                            {presentation.municipality}
                                                        </td>
                                                        <td className="border border-gray-300 px-3 py-2 text-sm">
                                                            <span className={getScoreColor(presentation.final_score)}>
                                                                {typeof presentation.final_score === 'number'
                                                                    ? presentation.final_score.toFixed(2)
                                                                    : '0.00'}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))}
                                        </tbody>
                                    </table>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </TabsContent>

                <TabsContent value="overall" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle className="flex items-center gap-2">
                                        <Trophy className="h-5 w-5" />
                                        Overall Rankings
                                    </CardTitle>
                                    <CardDescription>{filteredOverallResults.length} participants • Filtered results</CardDescription>
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm" onClick={handleViewTop3WinnersPDF}>
                                        <Printer className="mr-2 h-4 w-4" />
                                        Top 3 Winners PDF
                                    </Button>
                                    <Button variant="outline" size="sm" onClick={handleViewMunicipalitiesRankingPDF}>
                                        <Printer className="mr-2 h-4 w-4" />
                                        Municipalities Ranking PDF
                                    </Button>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <table className="w-full border-collapse border border-gray-300">
                                    <thead>
                                        <tr>
                                            <th className="border border-gray-300 px-3 py-2 text-left text-sm font-semibold">Rank</th>
                                            <th className="border border-gray-300 px-3 py-2 text-left text-sm font-semibold">Municipality</th>
                                            <th className="border border-gray-300 px-3 py-2 text-left text-sm font-semibold">
                                                Representatives (Completed/Total)
                                            </th>
                                            <th className="border border-gray-300 px-3 py-2 text-left text-sm font-semibold">Total Score</th>
                                            <th className="border border-gray-300 px-3 py-2 text-left text-sm font-semibold">Average Score</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredOverallResults
                                            .sort((a, b) => a.rank - b.rank)
                                            .map((municipalityResult) => (
                                                <tr key={municipalityResult.municipality} className="hover:bg-gray-50">
                                                    <td className="border border-gray-300 px-3 py-2 text-sm">
                                                        {getRankBadge(municipalityResult.rank)}
                                                    </td>
                                                    <td className="border border-gray-300 px-3 py-2 text-sm font-medium">
                                                        {municipalityResult.municipality}
                                                    </td>
                                                    <td className="border border-gray-300 px-3 py-2 text-sm">
                                                        {municipalityResult.completed_representative_count} /{' '}
                                                        {municipalityResult.total_representative_count}
                                                    </td>
                                                    <td className="border border-gray-300 px-3 py-2 text-sm">
                                                        <span className={getScoreColor(municipalityResult.total_score)}>
                                                            {municipalityResult.total_score.toFixed(2)}
                                                        </span>
                                                    </td>
                                                    <td className="border border-gray-300 px-3 py-2 text-sm">
                                                        <span className={getScoreColor(municipalityResult.percentage_score)}>
                                                            {municipalityResult.percentage_score.toFixed(2)}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>

            {/* Calculation Results Dialog */}
            <Dialog open={showCalculationDialog} onOpenChange={setShowCalculationDialog}>
                <DialogContent className="max-h-[95vh] max-w-2xl overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Calculator className="h-5 w-5 text-green-600" />
                            Calculation Results
                        </DialogTitle>
                        <DialogDescription>Overview of themes that were successfully calculated and those that are still pending.</DialogDescription>
                    </DialogHeader>

                    <div className="space-y-6">
                        {/* Successfully Calculated Themes */}
                        {calculationResults.completed.length > 0 && (
                            <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="h-5 w-5 text-green-600" />
                                    <h3 className="font-semibold text-green-700">Successfully Calculated ({calculationResults.completed.length})</h3>
                                </div>
                                <div className="space-y-2">
                                    {calculationResults.completed.map((theme) => (
                                        <div
                                            key={theme.id}
                                            className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50 p-3"
                                        >
                                            <div>
                                                <p className="font-medium text-green-800">{theme.name}</p>
                                                <p className="text-sm text-green-600">{theme.category}</p>
                                            </div>
                                            <Badge className="bg-green-100 text-green-800">✓ Complete</Badge>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Pending Themes */}
                        {calculationResults.pending.length > 0 && (
                            <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                    <AlertCircle className="h-5 w-5 text-orange-600" />
                                    <h3 className="font-semibold text-orange-700">Pending Calculation ({calculationResults.pending.length})</h3>
                                </div>
                                <div className="space-y-2">
                                    {calculationResults.pending.map((theme) => (
                                        <div
                                            key={theme.id}
                                            className="flex items-center justify-between rounded-lg border border-orange-200 bg-orange-50 p-3"
                                        >
                                            <div>
                                                <p className="font-medium text-orange-800">{theme.name}</p>
                                                <p className="text-sm text-orange-600">{theme.category}</p>
                                                <p className="mt-1 text-xs text-orange-500">{theme.reason}</p>
                                            </div>
                                            <Badge className="bg-orange-100 text-orange-800">⏳ Pending</Badge>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* No themes found */}
                        {calculationResults.completed.length === 0 && calculationResults.pending.length === 0 && (
                            <div className="py-4 text-center">
                                <p className="text-gray-500">No themes found for calculation.</p>
                            </div>
                        )}
                    </div>

                    <div className="flex justify-end gap-2 pt-4">
                        <Button variant="outline" onClick={() => setShowCalculationDialog(false)}>
                            Close
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </AdminLayout>
    );
}
