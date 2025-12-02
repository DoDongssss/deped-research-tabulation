import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ConfirmationDialog } from '@/components/ui/confirmation-dialog';

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import AdminLayout from '@/layouts/app/admin-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { AlertCircle, ChevronLeft, ChevronRight, Edit, Eye, Filter, Plus, Search, Trash2, Users } from 'lucide-react';
import { useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/admin',
    },
    {
        title: 'Contestants',
        href: '/admin/contestants',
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

interface Contestant {
    id: number;
    title: string;
    abstract: string;
    presenter_name: string;
    presenter_email: string;
    municipality: string;
    description: string;
    theme: {
        id: number;
        name: string;
        category: {
            id: number;
            name: string;
        };
    };
    status: string;
    created_at: string;
}

interface Theme {
    id: number;
    name: string;
    category: {
        id: number;
        name: string;
    };
}

interface PageProps {
    auth: {
        user: AuthUser | null;
    };
    contestants: {
        data: Contestant[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        links: Array<{
            url: string | null;
            label: string;
            active: boolean;
        }>;
    };
    themes: Theme[];
    categories: Array<{
        id: number;
        name: string;
    }>;
    municipalities: Array<{
        value: string;
        label: string;
    }>;
    filters: {
        search?: string;
        status?: string;
        theme_id?: string;
        municipality?: string;
        category_id?: string;
    };
    [key: string]: any;
}

export default function AdminContestants() {
    const { auth, contestants, themes, categories, municipalities, filters } = usePage<PageProps>().props;
    const user = auth.user;
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [editingContestant, setEditingContestant] = useState<Contestant | null>(null);
    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [statusFilter, setStatusFilter] = useState(filters.status || 'all');
    const [themeFilter, setThemeFilter] = useState(filters.theme_id || 'all');
    const [municipalityFilter, setMunicipalityFilter] = useState(filters.municipality || 'all');
    const [categoryFilter, setCategoryFilter] = useState(filters.category_id || 'all');

    // Confirmation dialog states
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [contestantToDelete, setContestantToDelete] = useState<number | null>(null);

    // View details modal state
    const [viewDetailsOpen, setViewDetailsOpen] = useState(false);
    const [selectedContestant, setSelectedContestant] = useState<Contestant | null>(null);

    // Debounced search effect
    useEffect(() => {
        const timer = setTimeout(() => {
            // Only trigger search if the search term has actually changed
            if (searchTerm !== filters.search) {
                const params: any = {
                    search: searchTerm,
                    status: statusFilter,
                    theme_id: themeFilter,
                    category_id: categoryFilter,
                };

                // Only include municipality if it's not 'all'
                if (municipalityFilter !== 'all') {
                    params.municipality = municipalityFilter;
                }

                router.get('/admin/contestants', params, {
                    preserveScroll: true,
                    preserveState: true,
                });
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [searchTerm]); // Only depend on searchTerm, not all filters

    // Debounced municipality filter effect
    useEffect(() => {
        const timer = setTimeout(() => {
            // Only trigger search if the municipality filter has actually changed
            if (municipalityFilter !== filters.municipality) {
                const params: any = {
                    search: searchTerm,
                    status: statusFilter,
                    theme_id: themeFilter,
                    category_id: categoryFilter,
                };

                // Only include municipality if it's not 'all'
                if (municipalityFilter !== 'all') {
                    params.municipality = municipalityFilter;
                }

                router.get('/admin/contestants', params, {
                    preserveScroll: true,
                    preserveState: true,
                });
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [municipalityFilter]); // Only depend on municipalityFilter

    // Separate effect for status, theme, and category filters
    useEffect(() => {
        if (statusFilter !== filters.status || themeFilter !== filters.theme_id || categoryFilter !== filters.category_id) {
            const params: any = {
                search: searchTerm,
                status: statusFilter,
                theme_id: themeFilter,
                category_id: categoryFilter,
            };

            // Only include municipality if it's not 'all'
            if (municipalityFilter !== 'all') {
                params.municipality = municipalityFilter;
            }

            router.get('/admin/contestants', params, {
                preserveScroll: true,
                preserveState: true,
            });
        }
    }, [statusFilter, themeFilter, categoryFilter]); // Only depend on filter changes

    const { data, setData, post, put, processing, errors, reset } = useForm({
        theme_id: '',
        title: '',
        abstract: '',
        presenter_name: '',
        presenter_email: '',
        municipality: '',
        description: '',
        status: 'pending',
        category_id: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingContestant) {
            put(`/admin/contestants/${editingContestant.id}`, {
                onSuccess: () => {
                    setIsAddDialogOpen(false);
                    setEditingContestant(null);
                    reset();
                },
            });
        } else {
            post('/admin/contestants', {
                onSuccess: () => {
                    setIsAddDialogOpen(false);
                    reset();
                },
            });
        }
    };

    const handleEdit = (contestant: Contestant) => {
        setEditingContestant(contestant);
        setData({
            theme_id: contestant.theme.id.toString(),
            title: contestant.title,
            abstract: contestant.abstract,
            presenter_name: contestant.presenter_name,
            presenter_email: contestant.presenter_email,
            municipality: contestant.municipality,
            description: contestant.description || '',
            status: contestant.status,
            category_id: contestant.theme.category.id.toString(),
        });
        setIsAddDialogOpen(true);
    };

    const handleDelete = (contestantId: number) => {
        setContestantToDelete(contestantId);
        setDeleteDialogOpen(true);
    };

    const confirmDelete = () => {
        if (contestantToDelete) {
            router.delete(`/admin/contestants/${contestantToDelete}`);
            setDeleteDialogOpen(false);
            setContestantToDelete(null);
        }
    };

    const handleViewDetails = (contestant: Contestant) => {
        setSelectedContestant(contestant);
        setViewDetailsOpen(true);
    };

    const getStatusBadge = (status: string) => {
        // Map database status to admin interface status
        const statusMap: Record<string, string> = {
            pending: 'pending',
            scored: 'approved', // Map scored to approved for admin interface
            completed: 'approved', // Map completed to approved for admin interface
            approved: 'approved',
            rejected: 'rejected',
        };

        const displayStatus = statusMap[status] || status;

        const variants = {
            pending: 'secondary',
            approved: 'default',
            rejected: 'destructive',
        } as const;

        return (
            <Badge variant={variants[displayStatus as keyof typeof variants] || 'secondary'}>
                {displayStatus.charAt(0).toUpperCase() + displayStatus.slice(1)}
            </Badge>
        );
    };

    return (
        <AdminLayout breadcrumbs={breadcrumbs}>
            <Head title="Manage Contestants" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6 pt-8 pb-8">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Manage Contestants</h1>
                        <p className="text-muted-foreground">Add, edit, and manage contestant presentations</p>
                    </div>
                    <Button onClick={() => setIsAddDialogOpen(true)}>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Contestant
                    </Button>
                </div>

                {/* Stats */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Contestants</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{contestants.total}</div>
                            <p className="text-xs text-muted-foreground">All presentations</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Pending</CardTitle>
                            <AlertCircle className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{contestants.data.filter((c: Contestant) => c.status === 'pending').length}</div>
                            <p className="text-xs text-muted-foreground">Awaiting approval</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Approved</CardTitle>
                            <Badge variant="default" className="h-4 w-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {contestants.data.filter((c: Contestant) => ['scored', 'completed', 'approved'].includes(c.status)).length}
                            </div>
                            <p className="text-xs text-muted-foreground">Approved presentations</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Rejected</CardTitle>
                            <Badge variant="destructive" className="h-4 w-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{contestants.data.filter((c: Contestant) => c.status === 'rejected').length}</div>
                            <p className="text-xs text-muted-foreground">Rejected presentations</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Search and Filters */}
                <Card>
                    <CardHeader>
                        <CardTitle>Search & Filters</CardTitle>
                        <CardDescription>Filter contestants by search term, status, or theme</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
                            <div>
                                <Label htmlFor="search">Search</Label>
                                <div className="relative">
                                    <Search className="absolute top-2.5 left-2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="search"
                                        placeholder="Search contestants..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="pl-8"
                                    />
                                </div>
                            </div>
                            <div>
                                <Label htmlFor="municipality-filter">Municipality</Label>
                                <Select value={municipalityFilter} onValueChange={setMunicipalityFilter}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="All Municipalities" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Municipalities</SelectItem>
                                        {municipalities.map((municipality) => (
                                            <SelectItem key={municipality.value} value={municipality.value}>
                                                {municipality.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label htmlFor="category-filter">Category</Label>
                                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="All Categories" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Categories</SelectItem>
                                        {categories.map((category) => (
                                            <SelectItem key={category.id} value={category.id.toString()}>
                                                {category.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label htmlFor="status-filter">Status</Label>
                                <Select value={statusFilter} onValueChange={setStatusFilter}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="All Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Status</SelectItem>
                                        <SelectItem value="pending">Pending</SelectItem>
                                        <SelectItem value="scored">Scored</SelectItem>
                                        <SelectItem value="completed">Completed</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label htmlFor="theme-filter">Theme</Label>
                                <Select value={themeFilter} onValueChange={setThemeFilter}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="All Themes" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Themes</SelectItem>
                                        {themes.map((theme) => (
                                            <SelectItem key={theme.id} value={theme.id.toString()}>
                                                {theme.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex items-end">
                                <Button
                                    onClick={() => {
                                        setSearchTerm('');
                                        setStatusFilter('all');
                                        setThemeFilter('all');
                                        setMunicipalityFilter('all');
                                        setCategoryFilter('all');
                                        router.get(
                                            '/admin/contestants',
                                            {},
                                            {
                                                preserveScroll: true,
                                                preserveState: true,
                                            },
                                        );
                                    }}
                                    className="w-full"
                                    variant="outline"
                                >
                                    <Filter className="mr-2 h-4 w-4" />
                                    Clear Filters
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Contestants Table */}
                <Card>
                    <CardHeader>
                        <CardTitle>Contestants</CardTitle>
                        <CardDescription>
                            Showing {contestants.data.length} of {contestants.total} contestants
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="max-h-[90vh] overflow-x-auto overflow-y-auto">
                            <table className="w-full">
                                <thead className="sticky top-0 z-10 bg-background">
                                    <tr className="border-b">
                                        <th className="w-1/3 p-2 text-left">Title</th>
                                        <th className="w-1/6 p-2 text-left">Presenter</th>
                                        <th className="w-1/6 p-2 text-left">Municipality</th>
                                        <th className="w-1/6 p-2 text-left">Theme</th>
                                        <th className="w-1/12 p-2 text-left">Category</th>
                                        <th className="w-1/12 p-2 text-left">Status</th>
                                        <th className="w-1/12 p-2 text-left">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {contestants.data.map((contestant: Contestant) => (
                                        <tr key={contestant.id} className="border-b hover:bg-muted/50">
                                            <td className="p-2">
                                                <div className="max-w-md" title={contestant.title}>
                                                    <div className="line-clamp-2 text-sm leading-relaxed">{contestant.title}</div>
                                                </div>
                                            </td>
                                            <td className="p-2">
                                                <div>
                                                    <div className="font-medium">{contestant.presenter_name}</div>
                                                    <div className="text-sm text-muted-foreground">{contestant.presenter_email}</div>
                                                </div>
                                            </td>
                                            <td className="p-2">
                                                <div className="max-w-xs truncate" title={contestant.municipality}>
                                                    {contestant.municipality}
                                                </div>
                                            </td>
                                            <td className="p-2">
                                                <div className="max-w-xs truncate" title={contestant.theme.name}>
                                                    {contestant.theme.name}
                                                </div>
                                            </td>
                                            <td className="p-2">
                                                <Badge variant="outline">{contestant.theme.category.name}</Badge>
                                            </td>
                                            <td className="p-2">{getStatusBadge(contestant.status)}</td>
                                            <td className="p-2">
                                                <div className="flex gap-2">
                                                    <Button variant="outline" size="sm" onClick={() => handleViewDetails(contestant)}>
                                                        <Eye className="h-4 w-4" />
                                                    </Button>
                                                    <Button variant="outline" size="sm" onClick={() => handleEdit(contestant)}>
                                                        <Edit className="h-4 w-4" />
                                                    </Button>

                                                    <Button variant="outline" size="sm" onClick={() => handleDelete(contestant.id)}>
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        {contestants.last_page > 1 && (
                            <div className="mt-6 flex items-center justify-between">
                                <div className="text-sm text-muted-foreground">
                                    Showing {(contestants.current_page - 1) * contestants.per_page + 1} to{' '}
                                    {Math.min(contestants.current_page * contestants.per_page, contestants.total)} of {contestants.total} results
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => {
                                            const url = new URL(window.location.href);
                                            url.searchParams.set('page', (contestants.current_page - 1).toString());
                                            router.get(
                                                url.toString(),
                                                {},
                                                {
                                                    preserveScroll: true,
                                                    preserveState: true,
                                                },
                                            );
                                        }}
                                        disabled={contestants.current_page === 1}
                                    >
                                        <ChevronLeft className="mr-1 h-4 w-4" />
                                        Previous
                                    </Button>

                                    <div className="flex items-center space-x-1">
                                        {/* Generate page numbers */}
                                        {Array.from({ length: contestants.last_page }, (_, i) => i + 1).map((page) => {
                                            // Show current page, first page, last page, and pages around current
                                            const shouldShow =
                                                page === 1 ||
                                                page === contestants.last_page ||
                                                (page >= contestants.current_page - 1 && page <= contestants.current_page + 1);

                                            if (!shouldShow) {
                                                // Show ellipsis
                                                if (page === contestants.current_page - 2 || page === contestants.current_page + 2) {
                                                    return (
                                                        <span key={`ellipsis-${page}`} className="px-2 py-2 text-sm text-muted-foreground">
                                                            ...
                                                        </span>
                                                    );
                                                }
                                                return null;
                                            }

                                            const isActive = page === contestants.current_page;

                                            return (
                                                <Button
                                                    key={page}
                                                    variant={isActive ? 'default' : 'outline'}
                                                    size="sm"
                                                    onClick={() => {
                                                        const url = new URL(window.location.href);
                                                        url.searchParams.set('page', page.toString());
                                                        router.get(
                                                            url.toString(),
                                                            {},
                                                            {
                                                                preserveScroll: true,
                                                                preserveState: true,
                                                            },
                                                        );
                                                    }}
                                                    className="min-w-[40px]"
                                                >
                                                    {page}
                                                </Button>
                                            );
                                        })}
                                    </div>

                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => {
                                            const url = new URL(window.location.href);
                                            url.searchParams.set('page', (contestants.current_page + 1).toString());
                                            router.get(
                                                url.toString(),
                                                {},
                                                {
                                                    preserveScroll: true,
                                                    preserveState: true,
                                                },
                                            );
                                        }}
                                        disabled={contestants.current_page === contestants.last_page}
                                    >
                                        Next
                                        <ChevronRight className="ml-1 h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Add/Edit Dialog */}
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                    <DialogContent className="max-w-4xl">
                        <DialogHeader>
                            <DialogTitle>{editingContestant ? 'Edit Contestant' : 'Add New Contestant'}</DialogTitle>
                            <DialogDescription>
                                {editingContestant
                                    ? 'Update contestant information and presentation details.'
                                    : 'Add a new contestant with their presentation details.'}
                            </DialogDescription>
                        </DialogHeader>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="category_id">Category *</Label>
                                    <Select
                                        value={data.category_id}
                                        onValueChange={(value) => {
                                            setData('category_id', value);
                                            setData('theme_id', ''); // Reset theme when category changes
                                        }}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a category" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {categories.map((category) => (
                                                <SelectItem key={category.id} value={category.id.toString()}>
                                                    {category.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.category_id && <p className="text-sm text-destructive">{errors.category_id}</p>}
                                </div>

                                <div>
                                    <Label htmlFor="theme_id">Theme *</Label>
                                    <Select value={data.theme_id} onValueChange={(value) => setData('theme_id', value)} disabled={!data.category_id}>
                                        <SelectTrigger>
                                            <SelectValue placeholder={data.category_id ? 'Select a theme' : 'Select category first'} />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {themes
                                                .filter((theme) => !data.category_id || theme.category.id.toString() === data.category_id)
                                                .map((theme) => (
                                                    <SelectItem key={theme.id} value={theme.id.toString()}>
                                                        {theme.name}
                                                    </SelectItem>
                                                ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.theme_id && <p className="text-sm text-destructive">{errors.theme_id}</p>}
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="title">Presentation Title *</Label>
                                <Input
                                    id="title"
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    placeholder="Enter presentation title"
                                    className="w-full"
                                />
                                {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
                            </div>

                            <div>
                                <Label htmlFor="abstract">Abstract *</Label>
                                <Textarea
                                    id="abstract"
                                    value={data.abstract}
                                    onChange={(e) => setData('abstract', e.target.value)}
                                    placeholder="Enter presentation abstract"
                                    rows={4}
                                />
                                {errors.abstract && <p className="text-sm text-destructive">{errors.abstract}</p>}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="presenter_name">Presenter Name *</Label>
                                    <Input
                                        id="presenter_name"
                                        value={data.presenter_name}
                                        onChange={(e) => setData('presenter_name', e.target.value)}
                                        placeholder="Enter presenter name"
                                    />
                                    {errors.presenter_name && <p className="text-sm text-destructive">{errors.presenter_name}</p>}
                                </div>

                                <div>
                                    <Label htmlFor="presenter_email">Presenter Email *</Label>
                                    <Input
                                        id="presenter_email"
                                        type="email"
                                        value={data.presenter_email}
                                        onChange={(e) => setData('presenter_email', e.target.value)}
                                        placeholder="Enter presenter email"
                                    />
                                    {errors.presenter_email && <p className="text-sm text-destructive">{errors.presenter_email}</p>}
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="municipality">Municipality *</Label>
                                <Input
                                    id="municipality"
                                    value={data.municipality}
                                    onChange={(e) => setData('municipality', e.target.value)}
                                    placeholder="Enter municipality name"
                                />
                                {errors.municipality && <p className="text-sm text-destructive">{errors.municipality}</p>}
                            </div>

                            <div>
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    placeholder="Enter additional description (optional)"
                                    rows={3}
                                />
                                {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
                            </div>

                            <div>
                                <Label htmlFor="status">Status *</Label>
                                <Select value={data.status} onValueChange={(value) => setData('status', value)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="pending">Pending</SelectItem>
                                        <SelectItem value="scored">Scored</SelectItem>
                                        <SelectItem value="completed">Completed</SelectItem>
                                    </SelectContent>
                                </Select>
                                {errors.status && <p className="text-sm text-destructive">{errors.status}</p>}
                            </div>

                            <div className="flex justify-end gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => {
                                        setIsAddDialogOpen(false);
                                        setEditingContestant(null);
                                        reset();
                                    }}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {editingContestant ? 'Update Contestant' : 'Add Contestant'}
                                </Button>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>

                {/* View Details Modal */}
                <Dialog open={viewDetailsOpen} onOpenChange={setViewDetailsOpen}>
                    <DialogContent className="max-h-[95vh] min-w-[600px] overflow-y-auto">
                        <DialogHeader>
                            <DialogTitle>Contestant Details</DialogTitle>
                            <DialogDescription>View complete information about this contestant</DialogDescription>
                        </DialogHeader>

                        {selectedContestant && (
                            <div className="space-y-6">
                                <div>
                                    <Label className="text-sm font-medium text-muted-foreground">Title</Label>
                                    <div className="mt-1 text-lg font-medium">{selectedContestant.title}</div>
                                </div>

                                <div>
                                    <Label className="text-sm font-medium text-muted-foreground">Abstract</Label>
                                    <div className="mt-1 text-sm whitespace-pre-wrap">{selectedContestant.abstract}</div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label className="text-sm font-medium text-muted-foreground">Presenter Name</Label>
                                        <div className="mt-1">{selectedContestant.presenter_name}</div>
                                    </div>
                                    <div>
                                        <Label className="text-sm font-medium text-muted-foreground">Presenter Email</Label>
                                        <div className="mt-1">{selectedContestant.presenter_email}</div>
                                    </div>
                                </div>

                                <div>
                                    <Label className="text-sm font-medium text-muted-foreground">Municipality</Label>
                                    <div className="mt-1">{selectedContestant.municipality}</div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label className="text-sm font-medium text-muted-foreground">Theme</Label>
                                        <div className="mt-1">{selectedContestant.theme.name}</div>
                                    </div>
                                    <div>
                                        <Label className="text-sm font-medium text-muted-foreground">Category</Label>
                                        <div className="mt-1">{selectedContestant.theme.category.name}</div>
                                    </div>
                                </div>

                                <div>
                                    <Label className="text-sm font-medium text-muted-foreground">Status</Label>
                                    <div className="mt-1">{getStatusBadge(selectedContestant.status)}</div>
                                </div>

                                {selectedContestant.description && (
                                    <div>
                                        <Label className="text-sm font-medium text-muted-foreground">Description</Label>
                                        <div className="mt-1 text-sm whitespace-pre-wrap">{selectedContestant.description}</div>
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="flex justify-end">
                            <Button variant="outline" onClick={() => setViewDetailsOpen(false)}>
                                Close
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>

                {/* Confirmation Dialog */}
                <ConfirmationDialog
                    open={deleteDialogOpen}
                    onOpenChange={setDeleteDialogOpen}
                    title="Delete Contestant"
                    description="Are you sure you want to delete this contestant? This action cannot be undone."
                    confirmText="Delete"
                    cancelText="Cancel"
                    variant="destructive"
                    onConfirm={confirmDelete}
                />
            </div>
        </AdminLayout>
    );
}
